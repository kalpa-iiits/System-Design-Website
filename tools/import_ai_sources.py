"""Build the site's full-text notes from the five local study folders."""
import html
import json
import re
import subprocess
import sys
from pathlib import Path

from bs4 import BeautifulSoup
from markdown_it import MarkdownIt
from ai_image_text import IMAGE_SUFFIXES, image_bytes, image_from_url, pdf_image_blocks, transcribe_blocks
from mcp_interview import mcp_interview_cards
from structured_study_cards import mcp_study_cards, rag_study_cards

ROOT = Path(__file__).resolve().parents[1]
TOPICS = {
    "ai-security": "AI Security",
    "agentic-ai": "Agentic AI",
    "ml": "ML",
    "rag": "RAG",
    "mcp": "MCP",
}
RAG_SOURCES = (
    ("RAG_1.pdf", "rag-8", "RAG 1", "guide"),
    ("interview_questions.pdf", "rag-1", "Interview Questions", "interview"),
)
STUDY_FORMATS = {".ipynb", ".pdf", ".html", ".md", ".txt"}
CREDENTIALS = (
    re.compile(r"(?<!\w)(?:sk-(?:proj-|ant-)?[A-Za-z0-9_-]{24,}|(?:gsk|gh[pousr]|hf|tvly|lsv2)[_-][A-Za-z0-9_-]{20,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[A-Z0-9]{16}|AIza[0-9A-Za-z_-]{35}|xox[baprs]-[0-9A-Za-z-]{20,}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{12,})(?!\w)"),
    re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]+?-----END [A-Z ]*PRIVATE KEY-----"),
    re.compile(r"(?im)(?:\b[\w-]*(?:api[_ -]?key|secret|password|token)[\w-]*[\x22\x27]?|\bauthorization)\s*[:=]\s*([\x22\x27])([^\n]*?)\1"),
    re.compile(r"(?i)\b(?:redis|rediss|postgres(?:ql)?|mongodb(?:\+srv)?|https?)://[^\s:/@]+:([^\s/@]+)@"),
    re.compile(r"(?i)\bbearer\s+([\w.-]{20,})"),
)
CONTACT = re.compile(r"(?i)\b[A-Z0-9._%+-]+@(?!example\.|test\.|localhost\b|domain\.)[A-Z0-9.-]+\.[A-Z]{2,}\b")
PLACEHOLDER = re.compile(r"(?i)your|dummy|example|placeholder|redacted|fake|^test|^none$|^null$|<|\.{3}|^\*+$|^\$")

# Retain the original defensive sections without copying operational attack material.
DEFENSIVE_CELLS = {
    "16.PyRIT_LLM_RedTeaming_Notes.ipynb": {2, 3, 4, 6, 36, 51, 57, 76, 77, 78},
    "red_pyrit.ipynb": {1, 3, 68, 83, 93, 139, 147, 151, 152, 153, 154},
}
NEMO_OMISSIONS = {32, 33, 34, 40, 41, 44, 45}

def notes_parser():
    markdown = MarkdownIt("commonmark", {"html": False}).enable("table")
    markdown.add_render_rule("link_open", lambda *_: "")
    markdown.add_render_rule("link_close", lambda *_: "")
    markdown.add_render_rule("image", lambda renderer, tokens, i, *_:
                             html.escape(renderer.renderInlineAsText(tokens[i].children, {}, {})))
    return markdown


markdown = notes_parser()


def redact(text):
    for pattern in CREDENTIALS:
        def replace(match):
            if not match.lastindex:
                return "[credential redacted]"
            group = match.lastindex
            original = match[group]
            # Keep terms and sample placeholders used in explanatory examples.
            if PLACEHOLDER.search(original) or not (
                (match.re.groups == 1 and original) or
                (len(original) >= 12 and not re.search(r"\s", original))
            ):
                return match[0]
            offset = match.start(group) - match.start()
            return match[0][:offset] + "[credential redacted]" + match[0][offset + len(original):]

        text = pattern.sub(replace, text)
    return CONTACT.sub("[email redacted]", text)


def join_text(value):
    return value if isinstance(value, str) else "".join(value or [])


def html_text(markup):
    soup = BeautifulSoup(markup, "html.parser")
    for node in soup.select("script, style, template, noscript, svg, [hidden], [aria-hidden=true], .jp-InputPrompt, .jp-OutputPrompt"):
        node.decompose()
    for node in soup.find_all("img", alt=True):
        node.replace_with(node.get("alt"))
    return (soup.body or soup).get_text("\n", strip=True)


def html_images(markup, directory):
    if not re.search(r"<(?:img|svg)\b", markup, re.I):
        return []
    soup = BeautifulSoup(markup, "html.parser")
    return [
        ("image", str(node).encode() if node.name == "svg" else image_from_url(node.get("src"), directory))
        for node in soup.find_all(["svg", "img"])
    ]


def output_blocks(output, directory):
    if output.get("output_type") == "stream":
        return [("output", join_text(output.get("text")))]
    if output.get("output_type") == "error":
        return [("output", "\n".join(output.get("traceback", [])))]
    media = output.get("data", {})
    images = [("image", image_bytes(media))] if any(key.startswith("image/") for key in media) else []
    if "text/html" in media:
        markup = join_text(media["text/html"])
        return [("output", html_text(markup)), *html_images(markup, directory), *images]
    for mime, kind in (("text/plain", "output"), ("text/markdown", "markdown"), ("text/latex", "text")):
        if mime in media:
            return [(kind, join_text(media[mime])), *images]
    return images


def notebook(path):
    cells = json.loads(path.read_text(encoding="utf-8")).get("cells", [])
    allowed = DEFENSIVE_CELLS.get(path.name)
    omitted = NEMO_OMISSIONS if path.name == "3.NeMo_Guardrails_Notes.ipynb" else set()
    blocks = []
    for number, cell in enumerate(cells):
        if (allowed is not None and number not in allowed) or number in omitted:
            continue
        kind = cell["cell_type"]
        source = join_text(cell.get("source"))
        blocks.append((kind if kind in {"markdown", "code"} else "text", source))
        if kind == "markdown":
            blocks.extend(("image", image_bytes(media)) for media in cell.get("attachments", {}).values())
            for match in re.finditer(r"!\[[^\]]*\]\(([^\s)]+)", source):
                url = match[1]
                if not url.startswith("attachment:"):
                    blocks.append(("image", image_from_url(url, path.parent)))
            blocks.extend(html_images(source, path.parent))
        # Defensive excerpts retain the source cells only, since output can include attack transcripts.
        if allowed is None:
            for output in cell.get("outputs", []):
                blocks.extend(output_blocks(output, path.parent))
    return transcribe_blocks(blocks)


def notebook_markdown(source):
    block = ["markdown", markdown.render(source)]
    if "$" in source or r"\[" in source or r"\(" in source:
        from ml_math import typeset_notes
        typeset_notes([(block, source)], parser=notes_parser())
    return block[1]


def encode(blocks, *, typeset_math=False):
    encoded = []
    for kind, value in blocks:
        if not value.strip():
            continue
        clean = redact(re.sub(r"\x1b\[[0-?]*[ -/]*[@-~]", "", value))
        render = notebook_markdown if typeset_math else markdown.render
        encoded.append([kind, render(clean) if kind == "markdown" else clean])
    return encoded


def notebook_sections(blocks):
    sections, batch, length = [], [], 0
    for kind, text in blocks:
        if batch and (length >= 20000 or (length >= 5000 and kind == "markdown" and text.startswith("<h1>"))):
            sections.append(batch)
            batch, length = [], 0
        batch.append([kind, text])
        length += len(text)
    if batch:
        sections.append(batch)
    return sections


def title_for(path, relative, blocks):
    if path.suffix == ".ipynb":
        for kind, text in blocks:
            if kind == "markdown":
                title = re.search(r"<h[12]>(.+?)</h[12]>", text, re.S)
                if title:
                    return BeautifulSoup(title[1], "html.parser").get_text().strip()
    if path.suffix == ".html":
        title = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser").title
        if title:
            return title.get_text().strip()
    return relative.stem.replace("_", " ")


def read_document(path):
    if path.suffix == ".ipynb":
        blocks = encode(notebook(path), typeset_math=True)
        return blocks, notebook_sections(blocks), "Section"
    if path.suffix == ".pdf":
        raw = subprocess.check_output(["pdftotext", "-layout", str(path), "-"], text=True)
        pages = raw.removesuffix("\f").split("\f")
        images_by_page = pdf_image_blocks(path)
        return [], [
            encode([("text", text), *((kind, value) for kind, value, _ in images_by_page.get(page, []))])
            for page, text in enumerate(pages, 1)
        ], "Page"
    raw = path.read_text(encoding="utf-8")
    kind = "markdown" if path.suffix == ".md" else "text"
    source = [("text", html_text(raw)), *html_images(raw, path.parent)] if path.suffix == ".html" else [(kind, raw)]
    blocks = encode(transcribe_blocks(source))
    return blocks, notebook_sections(blocks), "Section"


def source_paths(directory):
    for path in directory.rglob("*"):
        if not path.is_file() or any(part.startswith(".") for part in path.relative_to(directory).parts):
            continue
        if path.suffix not in STUDY_FORMATS or path.name.startswith("NxtJob Resume Guide"):
            continue
        if "SpamClassifier-master" in path.parts:
            continue
        # Prefer the editable notebook to HTML/PDF print exports of the same edition.
        if path.suffix in {".pdf", ".html"}:
            stem = re.sub(r" \(\d+\)$", "", path.stem)
            candidates = (
                path.with_name(stem + ".ipynb"),
                path.parent / "ipynb" / (stem + ".ipynb"),
                path.parent.parent / "old" / "ipynb" / (stem + ".ipynb"),
            )
            if any(candidate.exists() for candidate in candidates):
                continue
            if path.name == "RAG_Notes_AI_Engineer_Interview_Kit_2.html":
                continue  # The interview kit is included as a page-by-page document.
        yield path


def study_sources(topic, directory):
    if topic == "rag":
        # Keep existing source IDs so saved links still open at the same page.
        return [(directory / filename, doc_id, title, mode) for filename, doc_id, title, mode in RAG_SOURCES]
    if topic == "mcp":
        return [
            (directory / "Model Context Protocol.pdf", "mcp-1", "Model Context Protocol", "guide"),
            (None, "mcp-interview", "Interview Questions", "interview"),
        ]
    paths = sorted(source_paths(directory), key=lambda path: [
        (0, int(part)) if part.isdigit() else (1, part.casefold()) for part in re.split(r"(\d+)", str(path))
    ])
    return [(path, None, None, None) for path in paths]


def rag_guide_groups(cards):
    starts = {
        "Running Evaluations for a Chatbot with LangSmith": "Evaluation walkthrough",
        "Introduction to Retrieval Augmented Generation": "RAG foundations",
        "RAG Practical Implementation": "Setup and document ingestion",
        "Module: Retrieval-Augmented Generation": "Embeddings and vector stores",
        "Advanced Chunking: Semantic Chunking": "Chunking and retrieval strategies",
        "Query Enhancement #1: Query Expansion": "Query enhancement",
        "Introduction to Multimodal RAG": "Multimodal RAG",
        "AI Agents vs. Agentic AI": "Agents and LangChain",
        "Introduction to LangGraph": "LangGraph workflows",
        "Chapter: Agentic RAG — Concept": "Agentic and multi-agent RAG",
        "Chapter: Corrective RAG": "Adaptive retrieval, memory and caching",
        "Chapter: Vectorless RAG": "Vectorless retrieval",
        "Chapter: Guardrails With LangChain": "Guardrails, gateways and evaluation",
    }
    groups = []
    for i, card in enumerate(cards):
        title = next((label for prefix, label in starts.items() if card["title"].startswith(prefix)), None)
        if title or not groups:
            groups.append({"title": title or "RAG foundations", "start": i, "count": 0, "scope": ""})
        groups[-1]["count"] += 1
    return groups


def restore_rag_notebooks(sections, directory, mode):
    from rag_notebooks import build_notebook_cards
    notebooks = (sorted((directory / "Updated").glob("*.ipynb")) if mode == "guide"
                 else [directory / "old/ipynb/interview_questions.ipynb"])
    if notebooks and all(path.is_file() for path in notebooks):
        build_notebook_cards(sections, notebooks, markdown, redact, ROOT / "rag-outputs", mode == "interview")


def write_agentic_guide(directory, output):
    from agentic_study import build_agentic_guide
    cards, groups = build_agentic_guide(directory, ROOT / "agentic-outputs", markdown, redact)
    identifier = "agentic-ai-guide"
    filename = output / (identifier + ".js")
    filename.write_text(f"aiSourceContent.set({json.dumps(identifier)}, {json.dumps(cards, ensure_ascii=False)});\n")
    return {"id": identifier, "title": "Agentic AI", "source": "Agentic AI notebooks", "mode": "guide",
            "unit": "Topic", "count": len(cards), "cards": [{"title": card["title"]} for card in cards],
            "groups": groups}, filename


def main(input_root):
    output = ROOT / "ai-notes"
    output.mkdir(exist_ok=True)
    manifest = {}
    written = set()
    for topic, folder in TOPICS.items():
        directory = input_root / folder
        docs = manifest[topic] = []
        sources = study_sources(topic, directory)
        if not sources:
            raise ValueError(f"No study documents found in {directory}")
        guide_groups = []
        for path, doc_id, title, mode in sources:
            if mode:
                if topic == "mcp":
                    if path:
                        sections, groups = mcp_study_cards(path, redact)
                        guide_groups = groups
                    else:
                        sections, groups = mcp_interview_cards(guide_groups)
                else:
                    sections, groups = rag_study_cards(path, mode, redact)
                    restore_rag_notebooks(sections, directory, mode)
                    if mode == "guide":
                        groups = rag_guide_groups(sections)
                unit = "Topic" if mode == "guide" else "Question"
            elif topic == "ml" and path.suffix == ".pdf":
                from ml_study import ml_pdf
                blocks, sections, unit = [], ml_pdf(path, ROOT / "ml-outputs", redact), "Page"
            elif topic == "ml" and path.suffix == ".ipynb":
                from ml_study import ml_notebook
                sections = ml_notebook(path, ROOT / "ml-outputs", markdown, redact)
                blocks, unit = [block for part in sections for block in part], "Section"
            else:
                blocks, sections, unit = read_document(path)
            if not sections:
                continue
            doc_id = doc_id or f"{topic}-{len(docs) + 1}"
            relative = path.relative_to(directory) if path else None
            item = {
                "id": doc_id, "title": title or title_for(path, relative, blocks),
                "source": str(relative.with_suffix("")).replace("_", " ") if relative else "Practice based on the guide",
                "count": len(sections), "unit": unit,
            }
            if path and (path.name in DEFENSIVE_CELLS or path.name == "3.NeMo_Guardrails_Notes.ipynb"):
                item["excerpt"] = True
            if path is None:
                item["practice"] = True
            if mode:
                item["mode"] = mode
                item["cards"] = [
                    {key: entry[key] for key in ("title", "page") if key in entry} for entry in sections
                ]
                if groups:
                    item["groups"] = groups
            docs.append(item)
            filename = output / (doc_id + ".js")
            filename.write_text(
                f"aiSourceContent.set({json.dumps(doc_id)}, {json.dumps(sections, ensure_ascii=False)});\n",
                encoding="utf-8",
            )
            written.add(filename)
        image_paths = [] if topic == "rag" else [
            path for path in sorted(directory.rglob("*"))
            if path.is_file() and path.suffix.lower() in IMAGE_SUFFIXES
            and not any(part.startswith(".") for part in path.relative_to(directory).parts)
        ]
        if image_paths:
            if topic == "ml":
                from ml_study import chart
                sections = notebook_sections([
                    block for path in image_paths for block in (
                        ["markdown", markdown.render("## " + path.parent.name + " · " + path.stem.upper())],
                        ["ml-figure", chart(path.read_bytes(), ROOT / "ml-outputs")],
                    )
                ])
            else:
                sections = notebook_sections(encode(transcribe_blocks([
                    block for path in image_paths for block in (
                        ("markdown", "## " + path.stem), ("image", path.read_bytes())
                    )
                ])))
            if sections:
                doc_id = f"{topic}-images"
                docs.append({
                    "id": doc_id, "title": "Image and diagram text", "source": "Study images",
                    "count": len(sections), "unit": "Section",
                })
                filename = output / (doc_id + ".js")
                filename.write_text(
                    f"aiSourceContent.set({json.dumps(doc_id)}, {json.dumps(sections, ensure_ascii=False)});\n",
                    encoding="utf-8",
                )
                written.add(filename)
        if topic == "ml":
            from ml_curriculum import write_ml_curriculum
            curriculum, files = write_ml_curriculum(output, docs)
            docs[:0] = curriculum
            written.update(files)
        if topic == "ai-security":
            from security_study import write_security_guide
            guide, filename = write_security_guide(directory, output, docs)
            docs.insert(0, guide)
            written.add(filename)
        if topic == "agentic-ai":
            guide, filename = write_agentic_guide(directory, output)
            docs.insert(0, guide)
            written.add(filename)
        print(f"{folder}: {len(docs)} documents, {sum(item['count'] for item in docs)} sections/pages")
    for stale in output.glob("*.js"):
        if stale not in written:
            stale.unlink()
    (ROOT / "ai-source-index.js").write_text(
        "// Generated by tools/import_ai_sources.py.\nconst aiSourceIndex = "
        + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]).resolve())
