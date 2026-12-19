"""Build named study lessons from the site's existing, filtered security notes."""
import base64
import json
import hashlib
import io
import re
from pathlib import Path

from bs4 import BeautifulSoup
from PIL import Image
from ai_image_text import image_bytes, read_image_text
from ml_study import chart, fingerprint


def write_security_guide(directory, output, sources):
    from import_ai_sources import join_text, redact, study_sources

    assets = output.parent / "security-outputs"
    demo = json.loads(Path(__file__).with_name("security_demo_results.json").read_text())
    vectors = json.loads(Path(__file__).with_name("security_plot_assets.json").read_text())
    cards, groups = [], []
    for source, (path, *_) in zip(sources, study_sources("ai-security", directory), strict=True):
        serialized = (output / (source["id"] + ".js")).read_text()
        sections = json.loads(serialized.split(", ", 1)[1].removesuffix(");\n"))
        blocks = [block for section in sections for block in section]
        # A figure can only be attached to a code cell present in the published
        # notes. Never import outputs from notebooks marked as defensive excerpts.
        plots = {value: [vectors[fingerprint(value)]] for kind, value in blocks
                 if kind == "code" and fingerprint(value) in vectors}
        illustrations = {}
        if not source.get("excerpt"):
            codes = {value for kind, value in blocks if kind == "code"}
            for cell in json.loads(path.read_text())["cells"]:
                for attachment in cell.get("attachments", {}).values():
                    data = image_bytes(attachment)
                    _, transcript = read_image_text(data)
                    if not transcript:
                        continue
                    # Preserve illustrated pages at source resolution. Recoloring
                    # rasterized lettering damages its anti-aliased edges.
                    stream = io.BytesIO()
                    Image.open(io.BytesIO(data)).convert("RGB").save(stream, format="WEBP", lossless=True)
                    payload = stream.getvalue()
                    name = hashlib.sha256(payload).hexdigest()[:24] + ".webp"
                    (assets / name).write_bytes(payload)
                    illustrations[redact(transcript)] = name
                code = redact(join_text(cell["source"]))
                if code not in codes or code in plots:
                    continue
                pngs = [out["data"]["image/png"] for out in cell.get("outputs", [])
                        if "image/png" in out.get("data", {})]
                if pngs and path.name.startswith("1.LangSmith") and "Waterfall view of one trace" in code:
                    from trace_waterfall import draw_trace
                    plots[code] = [draw_trace(code, assets)]
                elif pngs:
                    plots[code] = [chart(base64.b64decode(join_text(data)), assets) for data in pngs]

        start = len(cards)
        group_title = re.sub(r"^(?:[^\w]+|Chapter — )+", "", source["title"])
        group_title = re.sub(r"\s*— (Complete|Expert) Notes$", "", group_title)
        group_title += " · Defensive excerpts" if source.get("excerpt") else ""
        headings = "12" if source["id"] in {"ai-security-16", "ai-security-17"} else "1"
        title, body = "Overview", []
        current_plots = []

        def finish():
            if body and any(kind != "markdown" or BeautifulSoup(value, "html.parser").get_text(strip=True)
                            for kind, value in body):
                cards.append({"title": title, "blocks": body.copy()})
            body.clear()

        for kind, value in blocks:
            if kind == "markdown":
                current_plots = []
                cursor = 0
                for match in re.finditer(rf"<h([{headings}])>(.*?)</h\1>", value, re.S):
                    if value[cursor:match.start()].strip():
                        body.append(["markdown", value[cursor:match.start()]])
                    finish()
                    title = BeautifulSoup(match[2], "html.parser").get_text(" ", strip=True)
                    if title == source["title"]:
                        title = "Overview"
                    cursor = match.end()
                if value[cursor:].strip():
                    body.append(["markdown", value[cursor:]])
            elif kind == "code":
                body.append([kind, value])
                current_plots = plots.get(value, [])
                for file in current_plots:
                    kind = "trace-waterfall" if "Waterfall view of one trace" in value else "security-chart"
                    body.append([kind, file])
                if fingerprint(value) in demo:
                    body.append(["demo-output", demo[fingerprint(value)]])
            elif kind == "image-text" and value in illustrations:
                body.append(["security-illustration", illustrations[value]])
            elif kind != "image-text" or not current_plots:
                body.append([kind, value])
        finish()
        groups.append({"title": group_title, "scope": "", "start": start, "count": len(cards)-start})

    identifier = "ai-security-guide"
    filename = output / (identifier + ".js")
    filename.write_text(f"aiSourceContent.set({json.dumps(identifier)}, {json.dumps(cards, ensure_ascii=False)});\n")
    return {"id": identifier, "title": "AI Security", "source": "AI Security notebooks", "mode": "guide",
            "unit": "Topic", "count": len(cards), "groups": groups,
            "cards": [{"title": card["title"]} for card in cards]}, filename
