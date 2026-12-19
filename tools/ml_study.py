"""Import recorded ML displays and source-matched, offline worked examples."""
import hashlib
import io
import json
import re
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image
from bs4 import BeautifulSoup

from ai_image_text import image_bytes, image_from_url


def fingerprint(text):
    return hashlib.sha256(text.strip().encode()).hexdigest()[:24]


def chart(data, directory):
    if not data:
        return None
    name = hashlib.sha256(data).hexdigest()[:24] + ".webp"
    target = directory / name
    directory.mkdir(exist_ok=True)
    if not target.exists():
        if data.lstrip().startswith(b"<"):
            if re.search(rb'(?:href|src)\s*=\s*["\'](?!#|data:)', data, re.I):
                return None
            data = subprocess.check_output(["rsvg-convert"], input=data)
        image = Image.open(io.BytesIO(data)).convert("RGBA")
        base = Image.new("RGB", image.size, "white")
        base.paste(image, mask=image.getchannel("A"))
        # Shift neutral paper and ink to the reader palette. Keep colored
        # series, heatmaps and categorical legends in their original hues.
        rgb = np.asarray(base).astype(np.float32)
        neutral = np.clip(1 - np.ptp(rgb, axis=2, keepdims=True) / 32, 0, 1)
        lum = rgb.mean(axis=2, keepdims=True) / 255
        ink, paper = np.array([231, 238, 251]), np.array([25, 35, 56])
        themed = rgb * (1-neutral) + (ink*(1-lum) + paper*lum)*neutral
        Image.fromarray(themed.astype("uint8")).save(target, quality=91, method=3)
    return name


def ml_notebook(path, directory, markdown, redact):
    from import_ai_sources import join_text, html_text
    directory.mkdir(exist_ok=True)
    fixtures = json.loads(Path(__file__).with_name("ml_demo_results.json").read_text()).get(path.stem, {})
    math_notes = []
    sections, batch, length = [], [], 0
    for number, cell in enumerate(json.loads(path.read_text())["cells"]):
        source = join_text(cell["source"]).strip()
        blocks = []

        def add(kind, value):
            if value and value.strip():
                clean = redact(re.sub(r"\x1b\[[0-?]*[ -/]*[@-~]", "", value)).strip()
                blocks.append([kind, markdown.render(clean) if kind == "markdown" else clean])
                if kind == "markdown" and any(mark in clean for mark in ("$", r"\(", r"\[")):
                    math_notes.append((blocks[-1], clean))

        if cell["cell_type"] == "markdown":
            # Attach demos immediately below the corresponding fenced example.
            lines = source.splitlines(keepends=True)
            start = 0
            for token in markdown.parse(source):
                if token.type != "fence":
                    continue
                result = fixtures.get(fingerprint(token.content))
                if token.info.strip() in {"", "text"} and re.search(r"┌|└|├|──|--+>|==+>|\+---", token.content):
                    add("markdown", "".join(lines[start:token.map[0]]))
                    add("ml-flow", token.content)
                    start = token.map[1]
                elif result:
                    end = token.map[1]
                    add("markdown", "".join(lines[start:end]))
                    blocks.extend(result)
                    start = end
            add("markdown", "".join(lines[start:]))
            for media in cell.get("attachments", {}).values():
                add("ml-figure", chart(image_bytes(media), directory))
            for url in re.findall(r"!\[[^\]]*\]\(([^\s)]+)", source):
                add("ml-figure", chart(image_from_url(url, path.parent), directory))
        else:
            add("code", source)
            for output in cell.get("outputs", []):
                data = output.get("data", {})
                figure = chart(image_bytes(data), directory)
                html = join_text(data.get("text/html", ""))
                if "<table" in html and 'class="dataframe"' in html:
                    table = BeautifulSoup(html, "html.parser").find("table", class_="dataframe")
                    if table:
                        rows = [[redact(td.get_text(" ", strip=True)) for td in row.find_all(["th", "td"], recursive=False)]
                                for row in table.find_all("tr")]
                        blocks.append(["ml-table", json.dumps(rows, ensure_ascii=False)])
                        continue
                if figure:
                    add("ml-chart", figure)
                elif output.get("output_type") == "error":
                    add("ml-error", output.get("ename", "Error") + ": " + output.get("evalue", ""))
                else:
                    value = join_text(output.get("text", data.get("text/plain", "")))
                    add("ml-output", value or html_text(join_text(data.get("text/html", ""))))
            if source and (len(blocks) == 1 or any(kind == "ml-error" for kind, _ in blocks)):
                blocks.extend(fixtures.get(f"{number}:{fingerprint(source)}", []))
        if batch and (length >= 20000 or (length >= 5000 and source.startswith("# "))):
            sections.append(batch)
            batch, length = [], 0
        batch.extend(blocks)
        length += sum(len(value) for _, value in blocks)
    if batch:
        sections.append(batch)
    from ml_math import typeset_notes
    typeset_notes(math_notes)
    return sections


def ml_pdf(path, directory, redact):
    """Pair extracted figures with their original study page."""
    import tempfile
    pages = subprocess.check_output(["pdftotext", "-layout", str(path), "-"], text=True)
    sections = [[["text", redact(page.strip())]] if page.strip() else []
                for page in pages.removesuffix("\f").split("\f")]
    listing = subprocess.check_output(["pdfimages", "-list", str(path)], text=True)
    with tempfile.TemporaryDirectory() as tmp:
        prefix = Path(tmp) / "figure"
        subprocess.run(["pdfimages", "-png", str(path), str(prefix)], check=True)
        for line in listing.splitlines()[2:]:
            page, index, kind, width, height, *_ = line.split()
            if kind != "image" or int(width) < 180 or int(height) < 48:
                continue
            image = Path(f"{prefix}-{int(index):03}.png")
            figure = chart(image.read_bytes(), directory)
            block = ["ml-figure", figure]
            if block not in sections[int(page)-1]:
                sections[int(page)-1].append(block)
    return sections
