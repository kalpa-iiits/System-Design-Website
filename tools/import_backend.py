"""Build the Backend question bank from the bundled PDF using Poppler."""
import json
import re
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "backend-interview-textbook.pdf"

# The original 120 questions, advanced continuation, and separately numbered supplement.
CHAPTERS = [
    ("python", "Python fundamentals and internals", 3, 7, 1, 15),
    ("django", "Django framework and ORM", 8, 13, 16, 35),
    ("drf", "Django REST Framework", 14, 18, 36, 50),
    ("postgresql", "PostgreSQL and databases", 19, 23, 51, 65),
    ("redis-celery", "Redis, Celery and concurrency", 24, 27, 66, 80),
    ("apis", "APIs, security and networking", 28, 30, 81, 90),
    ("scalability", "System design and scalability", 31, 34, 91, 105),
    ("debugging", "Production debugging scenarios", 35, 38, 106, 120),
    ("advanced-django", "Advanced Django", 58, 68, 121, 140),
    ("advanced-drf", "Advanced Django REST Framework", 69, 79, 141, 160),
    ("practice", "Supplemental backend practice", 39, 57, 1, 30),
]


def normalized(text):
    return "".join(text.split()).casefold()


def extract_chapter(spec, pages, xml_pages):
    slug, name, first_page, last_page, first_question, last_question = spec
    lines, starts = [], []
    for page in range(first_page, last_page + 1):
        page_lines = pages[page - 1].splitlines()
        # Sheet numbers are indented much farther than body text or code.
        page_lines = [line.rstrip() for line in page_lines if not re.fullmatch(r" {15,}\d+", line)]
        if slug == "practice" and page == 57:
            break  # The remaining recap is available in the original PDF.
        spans = xml_pages[page - 1].findall("text")
        cursor = 0
        for i, span in enumerate(spans):
            marker = "".join(span.itertext())
            match = re.match(r"^(\d+)\.\s", marker)
            if span.get("font") != "8" or span.get("left") != "66" or not match:
                continue
            number = int(match[1])
            title = marker
            for rest in spans[i + 1:]:
                if rest.get("font") not in {"8", "12"}:
                    break
                fragment = "".join(rest.itertext())
                if re.match(r"^\d+\.\s", fragment):
                    break
                title += (" " if abs(int(rest.get("top")) - int(span.get("top"))) > 4 else "") + fragment
            start = next(j for j in range(cursor, len(page_lines)) if normalized(page_lines[j]).startswith(normalized(marker)))
            end = start + 1
            while normalized("".join(page_lines[start:end])) != normalized(title):
                if end >= len(page_lines) or not normalized(title).startswith(normalized("".join(page_lines[start:end]))):
                    raise ValueError(f"Can't match question {number} on page {page}")
                end += 1
            title = re.sub(r"\s+", " ", " ".join(line.strip() for line in page_lines[start:end]))
            starts.append((number, title, page, len(lines) + start, len(lines) + end))
            cursor = end
        lines.extend(page_lines)
        lines.append("")

    if [entry[0] for entry in starts] != list(range(first_question, last_question + 1)):
        raise ValueError(f"Unexpected question numbering in {name}")
    questions = []
    for i, (number, title, page, _, body_start) in enumerate(starts):
        body_end = starts[i + 1][3] if i + 1 < len(starts) else len(lines)
        body = "\n".join(lines[body_start:body_end]).strip()
        if slug == "practice":
            body = re.split(r"\nPart 2:|\nFinal interview revision", body, maxsplit=1)[0].rstrip()
        if not body:
            raise ValueError(f"Missing answer to question {number} on page {page}")
        questions.append([title, page, body])
    return {"id": slug, "title": name, "page": first_page, "questions": questions}


def main():
    pages = subprocess.check_output(["pdftotext", "-layout", str(PDF), "-"], text=True).split("\f")
    xml = subprocess.check_output(["pdftohtml", "-xml", "-zoom", "1", "-i", "-stdout", str(PDF)])
    xml_pages = ET.fromstring(xml).findall("page")
    chapters = [extract_chapter(spec, pages, xml_pages) for spec in CHAPTERS]
    from format_backend import formatted_chapters
    chapters = formatted_chapters(chapters, CHAPTERS, xml_pages)
    data = json.dumps(chapters, ensure_ascii=False, indent=2)
    (ROOT / "backend-data.js").write_text(
        "// Generated from the Backend textbook by tools/import_backend.py.\n"
        f"const backendChapters = {data};\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
