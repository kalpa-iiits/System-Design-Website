"""Build RAG examples from notebook cells, before PDF line wrapping."""
import ast
import base64
import hashlib
import io
import json
import re
from pathlib import Path

from PIL import Image


def result_image(data, directory):
    with Image.open(io.BytesIO(data)) as image:
        encoded = io.BytesIO()
        image.save(encoded, format="WEBP", lossless=True)
    payload = encoded.getvalue()
    filename = hashlib.sha256(payload).hexdigest()[:24] + ".webp"
    directory.mkdir(exist_ok=True)
    (directory / filename).write_bytes(payload)
    return ["output-chart", filename]


def output_format(source):
    """Describe a variable print result without running calls or inventing values."""
    try:
        tree = ast.parse(source)
    except SyntaxError:
        return []
    def argument(node):
        if isinstance(node, ast.Constant):
            return str(node.value)
        if isinstance(node, ast.JoinedStr):
            return "".join(argument(part) for part in node.values)
        if isinstance(node, ast.FormattedValue):
            node = node.value
        return "{" + ast.unparse(node) + "}"

    lines = []
    def collect(node):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef, ast.Lambda)):
            return
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == "print":
            separator = next((argument(k.value) for k in node.keywords if k.arg == "sep"), " ")
            lines.append(separator.join(argument(arg) for arg in node.args))
            return
        for child in ast.iter_child_nodes(node):
            collect(child)

    collect(tree)
    if lines and any(line.strip() for line in lines):
        return [["output-format", "\n".join(lines).strip()]]
    if tree.body and isinstance(tree.body[-1], ast.Expr) and not isinstance(tree.body[-1].value, ast.Constant):
        return [["output-status", "The notebook did not save a result for this expression. Its value depends on the notebook state and inputs."]]
    return []


def build_notebook_cards(cards, notebooks, markdown, redact, directory, interview=False):
    from import_ai_sources import notebook_markdown

    def normalize(text):
        return re.sub(r"[^a-z0-9]", "", text.lower())

    local_results = json.loads(Path(__file__).with_name("rag-local-results.json").read_text())
    groups = [[] for _ in cards]
    index = -1
    ordinal = 0

    def prose(lines):
        if index >= 0 and lines.strip():
            groups[index].append(["markdown", notebook_markdown(redact(lines))])

    def example(source, outputs, language="python"):
        nonlocal ordinal
        if index < 0 or not source.strip():
            return
        source = source.rstrip()
        ordinal += 1
        clean = redact(source)
        groups[index].append(["code", clean])
        key = hashlib.sha256(f"{cards[index]['title']}\n{ordinal}\n{clean}".encode()).hexdigest()
        catalog = local_results.get(key, [])
        results = []
        for output in outputs:
            data = output.get("data", {})
            if "image/png" in data:
                themed = next((item for item in catalog if item[0] == "output-chart"
                              and item[1].endswith(".svg") and (directory / item[1]).is_file()), None)
                results.append(themed or result_image(base64.b64decode(data["image/png"]), directory))
            else:
                text = "".join(output.get("text", data.get("text/plain", ""))).rstrip()
                if text:
                    results.append(["output", redact(re.sub(r"\x1b\[[0-9;]*m", "", text))])
        if not results and language.lower() in ("python", "python3", "py", ""):
            results = catalog
            if not results:
                results = [[kind, redact(value)] for kind, value in output_format(source)]
        groups[index].extend(results)

    for path in notebooks:
        for cell in json.loads(path.read_text())["cells"]:
            source = "".join(cell["source"])
            if cell["cell_type"] == "code":
                example(source, cell.get("outputs", []))
                continue
            if cell["cell_type"] != "markdown":
                continue
            lines = source.splitlines(keepends=True)
            cursor = 0
            tokens = markdown.parse(source)
            for i, token in enumerate(tokens):
                if token.type == "heading_open" and index + 1 < len(cards):
                    heading = tokens[i + 1].content
                    if interview:
                        heading = re.sub(r"^Q\s*\d+\s*[.):]\s*", "", heading)
                    if not normalize(heading).startswith(normalize(cards[index+1]["title"])):
                        continue
                    prose("".join(lines[cursor:token.map[0]]))
                    index += 1
                    ordinal = 0
                    cursor = token.map[1]
                elif token.type == "fence":
                    prose("".join(lines[cursor:token.map[0]]))
                    before = "".join(lines[cursor:token.map[0]]).strip().splitlines()
                    lead = before[-1].strip("* ").lower() if before else ""
                    recorded = lead.startswith("actual output from this run")
                    documented = (lead.startswith(("this prints", "this produces output", "this shows output"))
                                  or lead.endswith(("— e.g.:", "example output:")))
                    if index >= 0 and (recorded or documented):
                        ordinal += 1
                        blocks = groups[index]
                        previous = next((j for j in range(len(blocks)-1, -1, -1)
                                         if blocks[j][0] == "code"), None)
                        result = ["output" if recorded else "output-example", redact(token.content.rstrip())]
                        if previous is None:
                            blocks.append(result)
                        else:
                            after = previous + 1
                            if after < len(blocks) and blocks[after][0] in ("output-status", "output-format"):
                                blocks.pop(after)
                            blocks.insert(after, result)
                    else:
                        example(token.content, [], token.info.strip())
                    cursor = token.map[1]
            prose("".join(lines[cursor:]))
    if index + 1 != len(cards):
        raise ValueError(f"Matched {index+1} of {len(cards)} topics in {notebooks}")
    for card, blocks in zip(cards, groups):
        transcripts = [b for b in card["blocks"] if b[0].endswith("image-text")]
        card["blocks"] = blocks + transcripts
