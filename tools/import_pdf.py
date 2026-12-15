"""Import the bundled PDF into the offline reader using Poppler."""
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "System_design_final.pdf"


def normalized(line):
    return re.sub(r"[^\w]+", "", line.casefold())


def figure_position(figure, page, lines):
    """Find the first extracted text line below the figure."""
    end = float(figure.get("top")) + float(figure.get("height"))
    candidates = sorted(page.findall("text"), key=lambda item: float(item.get("top")))
    for item in candidates:
        if float(item.get("top")) < end - 2:
            continue
        phrase = normalized("".join(item.itertext()))
        if len(phrase) < 8:
            continue
        for index, line in enumerate(lines):
            if phrase in normalized(line):
                while index > 0 and lines[index - 1].strip():
                    index -= 1
                return index
    return len(lines)


def source_heading_lines(page, lines):
    """Match bold, left-aligned PDF headings to their layout-text line numbers."""
    text_runs = []
    for node in page.findall("text"):
        left = float(node.get("left"))
        if not 97 <= left <= 110 or node.find("b") is None:
            continue
        whole = "".join(node.itertext()).strip()
        bold = "".join(node.find("b").itertext()).strip()
        if len(normalized(bold)) < 4 or not whole.startswith(bold):
            continue
        text_runs.append((normalized(whole), normalized(bold), bold))

    heads = {}
    for index, line in enumerate(lines):
        phrase = normalized(line)
        if not phrase or re.search(r"\S {4,}\S", line):
            continue
        at_start = not index or not lines[index - 1].strip()
        for full, prefix, title in text_runs:
            if phrase == prefix == full:
                if not at_start and index - 1 in heads and len(lines[index - 1].strip()) >= 60:
                    heads[index - 1] += " " + title.rstrip(":")
                elif at_start or re.search(r"\w\s+\w", title) or title.casefold() in {"storage", "traffic", "bandwidth", "schema"}:
                    heads[index] = title.rstrip(":")
                break
            numbered = re.match(r"^(?:[1-9]\d*|[A-H])\.\s+", title)
            labeled = title[0].isupper() and (
                title.endswith(":") or line.lstrip().casefold().startswith(title.casefold() + ":")
            )
            if (numbered or labeled) and phrase.startswith(prefix) and len(title) < 120:
                heads[index] = title.rstrip(":")
                break
    return heads


def write_source_headings(pages, xml_pages):
    headings = {}
    for number, (text, page) in enumerate(zip(pages, xml_pages), 1):
        lines = text.replace("\u200b", "").strip("\n").splitlines()
        starts = source_heading_lines(page, lines)
        if starts:
            headings[number] = starts
    file = ROOT / "source-headings.js"
    rows = "\n".join(f"  {page}: {json.dumps(headings[page], ensure_ascii=False)}," for page in headings)
    file.write_text(f"// Bold subtopic titles extracted from the original PDF.\nconst sourceSubtopics = {{\n{rows}\n}};\n", encoding="utf-8")


def main():
    figures = ROOT / "source-figures"
    figures.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        xml_file = Path(directory) / "source.xml"
        subprocess.run(["pdftohtml", "-q", "-xml", "-noroundcoord", str(PDF), str(xml_file)], check=True)
        text = subprocess.check_output(["pdftotext", "-layout", str(PDF), "-"], text=True)
        pages = text.removesuffix("\f").split("\f")
        xml_pages = ElementTree.parse(xml_file).getroot().findall("page")
        if len(pages) != len(xml_pages):
            raise ValueError("Text and diagram extraction disagree on the number of pages.")
        write_source_headings(pages, xml_pages)

        records = []
        for number, (text, page) in enumerate(zip(pages, xml_pages), 1):
            if int(page.get("number")) != number:
                raise ValueError(f"Unexpected PDF page number at page {number}.")
            lines = text.replace("\u200b", "").strip("\n").splitlines()
            page_figures = []
            for index, figure in enumerate(page.findall("image"), 1):
                image = Path(figure.get("src"))
                filename = f"page-{number}-{index}{image.suffix.lower()}"
                shutil.copyfile(image, figures / filename)
                page_figures.append({
                    "line": figure_position(figure, page, lines),
                    "file": filename,
                    "ratio": round(float(figure.get("width")) / float(figure.get("height")), 4),
                })
            records.append(["\n".join(lines), page_figures])

    data = "\n".join(f"  {json.dumps(row, ensure_ascii=False)}," for row in records)
    (ROOT / "source-pages.js").write_text(
        f"// Generated by tools/import_pdf.py from the bundled study PDF.\nconst sourcePages = [\n{data}\n];\n",
        encoding="utf-8",
    )
    print(f"Imported {len(records)} pages and {sum(len(row[1]) for row in records)} diagrams.")


if __name__ == "__main__":
    main()
