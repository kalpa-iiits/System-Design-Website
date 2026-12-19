"""Organize the Agentic AI notebooks by their own section headings."""
import base64
import hashlib
import json
import re

from pathlib import Path

from rag_notebooks import output_format, result_image
from structured_study_cards import literal_list_output


def build_agentic_guide(directory, destination, markdown, redact):
    from import_ai_sources import notebook_markdown

    examples = json.loads(Path(__file__).with_name("agentic_example_results.json").read_text())
    cards, groups = [], []
    for path in sorted(directory.glob("*.ipynb"), key=lambda p: int(p.name.split(".", 1)[0])):
        start = len(cards)
        title = path.stem
        card = None

        def section(name):
            nonlocal card
            card = {"title": redact(name.strip().replace("`", "")), "blocks": []}
            cards.append(card)

        def add(kind, value):
            if card is None:
                section("Overview")
            card["blocks"].append([kind, value])

        def prose(text):
            if text.strip():
                add("markdown", notebook_markdown(redact(text)))

        for cell in json.loads(path.read_text())["cells"]:
            source = "".join(cell["source"])
            if cell["cell_type"] == "markdown":
                lines = source.splitlines(keepends=True)
                tokens = markdown.parse(source)
                cursor = 0
                for i, token in enumerate(tokens):
                    if token.type != "heading_open" or token.tag not in ("h1", "h2"):
                        continue
                    prose("".join(lines[cursor:token.map[0]]))
                    heading = tokens[i+1].content
                    if token.tag == "h1" and title == path.stem:
                        title = heading.strip().replace("`", "")
                    else:
                        section(heading)
                    cursor = token.map[1]
                prose("".join(lines[cursor:]))
            elif cell["cell_type"] == "code" and source.strip():
                add("code", redact(source.rstrip()))
                outputs = cell.get("outputs", [])
                for output in outputs:
                    data = output.get("data", {})
                    if "image/png" in data:
                        png = base64.b64decode(data["image/png"])
                        file = hashlib.sha256(png).hexdigest()[:24] + ".svg"
                        if not (destination / file).exists():
                            _, file = result_image(png, destination)
                        add("output-chart", file)
                    else:
                        text = "".join(output.get("text", data.get("text/plain", ""))).rstrip()
                        if text:
                            add("output", redact(re.sub(r"\x1b\[[0-9;]*m", "", text)))
                if not outputs:
                    fingerprint = hashlib.sha256(source.strip().encode()).hexdigest()[:24]
                    sample = examples.get(path.name.split(".", 1)[0], {}).get(fingerprint)
                    if sample is not None:
                        for kind, value in sample:
                            add(kind, redact(value))
                        continue
                    result = literal_list_output(source)
                    if result:
                        add("output", redact(result))
                    else:
                        for kind, value in output_format(source):
                            add(kind, redact(value))
        # Carry outline-only part titles into their first substantive card.
        outline = []
        for entry in cards[start:]:
            if not entry["blocks"]:
                outline.append(["heading", entry["title"]])
            elif outline:
                entry["blocks"][:0] = outline
                outline = []
        cards[start:] = [entry for entry in cards[start:] if entry["blocks"]]
        groups.append({"title": redact(title), "scope": "", "start": start, "count": len(cards)-start})
    return cards, groups
