"""Read the RAG and MCP sources as structured study cards."""

import ast
import ctypes
import json
import re
import subprocess
from collections import defaultdict, deque
from dataclasses import dataclass
from pathlib import Path
from xml.etree import ElementTree

from pypdfium2 import PdfDocument, raw

from ai_image_text import pdf_image_blocks
from import_tables import table_grids

QUESTION = re.compile(r"^Q\s*(\d+)\s*[.):]\s*", re.I)
LIST_MARK = re.compile(r"^(?:[•▪◦]\s*|[-–]\s+)(.+)$|^(\d+)\.\s+(.+)$")
PROMPT = re.compile(r"^(?:In|Out)\s*\[\s*\d*\s*\]:?")
SENTENCE_END = re.compile(r"[.!?:;)\]]$")


@dataclass
class Line:
    page: int
    y: int
    left: int
    right: int
    size: int
    mono: bool
    text: str
    columns: tuple
    image_kind: str = ""
    table: list | None = None
    code: str = ""
    prompt: str = ""


def pdf_table_rows(page):
    # Printed notebook tables use cell backgrounds that abut along shared column edges.
    _, height = page.get_size()
    ranges = defaultdict(set)
    for path in page.get_objects(filter=(raw.FPDF_PAGEOBJ_PATH,)):
        left, bottom, right, top = path.get_bounds()
        if right - left >= 15 and 15 <= top - bottom <= 220:
            ranges[(round((height - top) * 1.5), round((height - bottom) * 1.5))].add(
                (round(left * 1.5), round(right * 1.5))
            )
    rows = []
    for (top, bottom), cells in sorted(ranges.items()):
        connected = []
        for left, right in sorted(cells):
            if not connected or abs(left - connected[-1][-1]) > 2:
                connected.append([left, right])
            else:
                connected[-1].append(right)
        rows.extend((top, bottom, edges) for edges in connected if len(edges) >= 3 and edges[-1] - edges[0] >= 100)
    regions = []
    for top, bottom, edges in rows:
        if regions and regions[-1][-1][2] == edges and abs(top - regions[-1][-1][1]) <= 2:
            regions[-1].append((top, bottom, edges))
        else:
            regions.append([(top, bottom, edges)])
    return [region for region in regions if len(region) >= 2]


def join_fragments(fragments):
    rows = []
    for fragment in sorted(fragments):
        if not rows or fragment[0] - rows[-1][0][0] > 4:
            rows.append([])
        rows[-1].append(fragment)
    lines = []
    for row in rows:
        text, previous_right = "", None
        for _, left, right, _, _, value in sorted(row, key=lambda part: part[1]):
            if previous_right is not None and left - previous_right > 3 and not text.endswith(" ") and not value.startswith(" "):
                text += " "
            text += value
            previous_right = right
        lines.append(text)
    return clean_text(" ".join(lines))


def extract_tables(fragments, regions, page):
    tables = []
    for region in regions:
        first_y, _, edges = region[0]
        cells = [[[] for _ in edges[1:]] for _ in region]
        used = set()
        header = [[] for _ in edges[1:]]
        header_parts = set()
        for fragment in fragments:
            y, x, _, size, _, text = fragment
            if not text.strip():
                continue
            column = next((i for i, (left, right_edge) in enumerate(zip(edges, edges[1:]))
                           if left - 1 <= x < right_edge - 1), None)
            if column is None:
                continue
            for r, (top, bottom, _) in enumerate(region):
                if top <= y < bottom:
                    cells[r][column].append(fragment)
                    used.add(fragment)
                    break
            else:
                if first_y - 23 <= y < first_y and size <= 19:
                    header[column].append(fragment)
                    header_parts.add(fragment)
        if len([row for row in cells if any(row)]) < 2:
            continue
        if all(header):
            cells.insert(0, header)
            used.update(header_parts)
        rendered = [[join_fragments(cell) for cell in row] for row in cells if any(row)]
        tables.append(Line(page, min(item[0] for item in used), edges[0], edges[-1],
                           0, False, "", (), table=rendered))
        fragments = [fragment for fragment in fragments if fragment not in used]
    return fragments, tables


def mcp_code_rows(page):
    # PDF extraction inserts spaces inside LaTeX code tokens. Use glyph origins to
    # distinguish actual columns from those inferred spaces.
    _, height = page.get_size()
    rows = defaultdict(list)
    text = page.get_textpage()
    try:
        x, y = ctypes.c_double(), ctypes.c_double()
        for i in range(text.count_chars()):
            if raw.FPDFText_IsGenerated(text.raw, i) or not raw.FPDFText_GetCharOrigin(
                text.raw, i, ctypes.byref(x), ctypes.byref(y)
            ):
                continue
            if x.value < 69:
                continue
            character = chr(raw.FPDFText_GetUnicode(text.raw, i))
            if character.isprintable():
                rows[round((height - y.value) * 1.5)].append((x.value, character))
    finally:
        text.close()
    result = {}
    for baseline, glyphs in rows.items():
        code, previous = [], None
        for x, char in sorted(glyphs):
            if previous is not None:
                code.append(" " * max(0, round((x - previous) / 6.45) - 1))
            code.append(char)
            previous = x
        result[baseline] = (round(min(x for x, _ in glyphs) * 1.5), "".join(code))
    return result


def pdf_lines(path: Path, *, mcp=False):
    tree = ElementTree.fromstring(subprocess.check_output(
        ["pdftohtml", "-q", "-xml", "-i", "-stdout", str(path)]
    ))
    fonts = {node.get("id"): (int(node.get("size")), bool(re.search(r"Menlo|Inconsolata", node.get("family", ""))))
             for node in tree.iter("fontspec")}
    positions = defaultdict(deque)
    result = []
    with PdfDocument(path) as doc:
        regions, code_rows = {}, {}
        for i, page in enumerate(doc, 1):
            try:
                regions[i] = pdf_table_rows(page)
                if mcp:
                    for image in page.get_objects(filter=(raw.FPDF_PAGEOBJ_IMAGE,)):
                        width, height = image.get_px_size()
                        top = round((page.get_height() - image.get_bounds()[3]) * 1.5)
                        positions[i, width, height].append(top)
                    code_rows[i] = mcp_code_rows(page)
                    for xs, ys, _ in table_grids(page):
                        edges = [round(x * 1.5) for x in xs]
                        rows = [(round(top * 1.5), round(bottom * 1.5), edges)
                                for top, bottom in zip(ys, ys[1:])]
                        if not any(region[0][0] < rows[-1][1] and rows[0][0] < region[-1][1]
                                   for region in regions[i]):
                            regions[i].append(rows)
            finally:
                page.close()
    images = pdf_image_blocks(path, positions if mcp else None)
    for page in tree.findall("page"):
        number = int(page.get("number"))
        fragments = []
        for node in page.findall("text"):
            text = "".join(node.itertext())
            if text:
                size, mono = fonts[node.get("font")]
                if mcp and size == 9:
                    continue
                left = int(node.get("left"))
                baseline = int(node.get("top")) + round(int(node.get("height")) * .75)
                fragments.append((baseline, left, left + int(node.get("width")), size, mono, text))
        fragments, tables = extract_tables(fragments, regions[number], number)
        rows = []
        for fragment in sorted(fragments):
            if not rows or fragment[0] - rows[-1][0][0] > 4:
                rows.append([])
            rows[-1].append(fragment)
        page_lines = []
        for row in rows:
            visible = [part for part in row if part[-1].strip()]
            if not visible:
                continue
            ordered = sorted(visible, key=lambda part: part[1])
            columns = []
            previous_right = None
            for _, left, right, _, _, text in ordered:
                if previous_right is None or left - previous_right > 23:
                    columns.append((left, text))
                else:
                    x, previous = columns[-1]
                    spacer = " " if left - previous_right > 3 and not previous.endswith(" ") and not text.startswith(" ") else ""
                    columns[-1] = (x, previous + spacer + text)
                previous_right = right
            compact = tuple((x, text.strip()) for x, text in columns)
            text = " ".join(text for _, text in compact)
            size = max(part[3] for part in row)
            # Keep notebook cell markers and literal code whitespace in their original order.
            prompt = ordered[0][-1].strip() if ordered[0][1] < 100 and PROMPT.match(ordered[0][-1]) else ""
            code_parts = sorted((part for part in row if not prompt or part[1] >= 100), key=lambda part: part[1])
            mono = all(part[4] for part in visible) or bool(prompt)
            code = "".join(part[-1] for part in code_parts).rstrip() if mono else ""
            left = code_parts[0][1] if mono and code_parts else ordered[0][1]
            if mcp and mono:
                baseline = row[0][0]
                saved = min(code_rows[number], key=lambda y: abs(y - baseline), default=None)
                if saved is not None and abs(saved - baseline) <= 4:
                    left, code = code_rows[number][saved]
            page_lines.append(Line(number, row[0][0], left, max(part[2] for part in row), size, mono,
                                   text, compact, code=code, prompt=prompt))
        deferred_images = []
        for kind, text, y in images.get(number, []):
            if mcp and kind == "image-text":
                continue
            line = Line(number, y or 0, 0, 0, 0, False, text, (), image_kind=kind)
            (deferred_images if y is None else page_lines).append(line)
        result.extend(sorted([*page_lines, *tables], key=lambda line: line.y))
        result.extend(deferred_images)
    return result


def nearby(first, second):
    return first.page == second.page and second.y - first.y <= max(first.size, second.size) * 1.65


def clean_text(text):
    return re.sub(r"\s+", " ", text).strip()


def code_line(row, left):
    return " " * max(0, round((row.left - left) / 9)) + row.code


def structured_blocks(lines, redact, heading_size=27):
    blocks = []
    paragraph = []
    list_items = []
    list_kind = None
    previous = None

    def flush_paragraph():
        if paragraph:
            blocks.append(["paragraph", redact(clean_text(" ".join(paragraph)))])
            paragraph.clear()

    def flush_list():
        nonlocal list_kind
        if list_items:
            blocks.append(["numbered" if list_kind == "numbered" else "list",
                           [redact(clean_text(item)) for item in list_items]])
            list_items.clear()
        list_kind = None

    def flush():
        flush_paragraph()
        flush_list()

    i = 0
    while i < len(lines):
        row = lines[i]
        if not row.text and row.table is None:
            i += 1
            continue
        if row.table is not None:
            flush()
            blocks.append(["table", [[redact(value) for value in cells] for cells in row.table]])
        elif row.image_kind:
            flush()
            blocks.append([row.image_kind, redact(row.text)])
        elif row.mono:
            flush()
            code = [row]
            if row.prompt:
                blocks.append(["code-label", redact(row.prompt)])
            while i + 1 < len(lines) and lines[i + 1].mono and not lines[i + 1].prompt:
                i += 1
                code.append(lines[i])
            margin = min(line.left for line in code)
            snippets = []
            for n, line in enumerate(code):
                prior = code[n - 1] if n else None
                if prior and prior.page == line.page and line.y - prior.y >= 30:
                    snippets.append("")
                snippets.append(code_line(line, margin))
            if any(fragment.strip() for fragment in snippets):
                blocks.append(["code", redact("\n".join(snippets))])
            row = code[-1]
        elif row.size >= heading_size or (row.text[:1].isupper() and row.text.endswith(":") and len(row.text) <= 85 and len(row.columns) == 1):
            flush()
            heading = [row.text]
            if row.size >= heading_size:
                while i + 1 < len(lines):
                    following = lines[i + 1]
                    if following.size != row.size or following.mono or not nearby(row, following):
                        break
                    i += 1
                    heading.append(following.text)
                    row = following
            blocks.append(["heading", redact(clean_text(" ".join(heading)))])
        elif len(row.columns) >= 2 and i + 1 < len(lines) and len(lines[i + 1].columns) == len(row.columns) and nearby(row, lines[i + 1]) and all(abs(x - y) <= 22 for (x, _), (y, _) in zip(row.columns, lines[i + 1].columns)):
            flush()
            table = [[redact(text) for _, text in row.columns]]
            while i + 1 < len(lines):
                following = lines[i + 1]
                if len(following.columns) != len(row.columns) or not nearby(row, following):
                    break
                if not all(abs(x - y) <= 22 for (x, _), (y, _) in zip(row.columns, following.columns)):
                    break
                i += 1
                table.append([redact(text) for _, text in following.columns])
                row = following
            blocks.append(["table", table])
        else:
            mark = LIST_MARK.match(row.text)
            aligned = row.left >= 145 and row.size >= 16 and len(row.columns) == 1
            if mark or aligned:
                flush_paragraph()
                kind = "numbered" if mark and mark[2] else "bullet"
                if list_kind != kind and (mark or not list_items):
                    flush_list()
                    list_kind = kind
                if mark:
                    list_items.append(f"{mark[2]}. {mark[3]}" if mark[2] else mark[1])
                elif list_items and previous and nearby(previous, row) and abs(previous.left - row.left) <= (24 if list_kind == "numbered" else 0) and (
                    not SENTENCE_END.search(previous.text) and (list_kind == "numbered" or previous.right > 810 or row.text[:1].islower())
                ):
                    list_items[-1] += " " + row.text
                else:
                    list_items.append(row.text)
            else:
                flush_list()
                if previous is not None and previous.page == row.page and not nearby(previous, row):
                    flush_paragraph()
                paragraph.append(row.text)
        previous = row
        i += 1
    flush()
    return blocks


def guide_chapters(lines, redact):
    chapters = []
    i = 0
    while i < len(lines):
        row = lines[i]
        if row.size != 39 or row.mono or not re.search(r"[A-Za-z]{3}", row.text):
            i += 1
            continue
        first = i
        title = [row.text]
        while i + 1 < len(lines):
            following = lines[i + 1]
            if following.size != 39 or following.mono or not nearby(row, following):
                break
            i += 1
            title.append(following.text)
            row = following
        chapters.append((first, i + 1, row.page, redact(clean_text(" ".join(title)))))
        i += 1
    if not chapters:
        raise ValueError("No lesson headings found in the RAG guide")
    cards = []
    for index, (first, start, page, title) in enumerate(chapters):
        end = chapters[index + 1][0] if index + 1 < len(chapters) else len(lines)
        body = lines[start:end]
        if index == 0:
            body = lines[:first] + body
        cards.append({"title": title, "page": page, "blocks": structured_blocks(body, redact)})
    return cards, []


def interview_cards(lines, redact):
    questions = [i for i, row in enumerate(lines) if row.size == 27 and QUESTION.match(row.text)]
    if not questions:
        raise ValueError("No numbered questions found in the RAG interview notes")
    groups = []
    cards = []
    for position, first in enumerate(questions):
        row = lines[first]
        match = QUESTION.match(row.text)
        if match[1] == "1" or not groups:
            last_heading = first - 1
            start_heading = last_heading
            while start_heading >= 0 and lines[start_heading].size == 39:
                start_heading -= 1
            title = clean_text(" ".join(line.text for line in lines[start_heading + 1:first]))
            start_scope = start_heading
            while start_scope >= 0 and lines[start_scope].size == 33:
                start_scope -= 1
            scope = clean_text(" ".join(line.text for line in lines[start_scope + 1:start_heading + 1]))
            if scope:
                scope = re.split(r"\s+—\s+", scope, maxsplit=1)[0]
            groups.append({"title": redact(title or "Interview questions"), "scope": redact(scope),
                           "start": position, "count": 0})
        groups[-1]["count"] += 1

        last = first + 1
        question = [row.text[match.end():]]
        while last < len(lines) and lines[last].size == 27 and not QUESTION.match(lines[last].text):
            question.append(lines[last].text)
            last += 1
        end = questions[position + 1] if position + 1 < len(questions) else len(lines)
        if end < len(lines) and QUESTION.match(lines[end].text)[1] == "1":
            # Group headings describe the following set of questions, not the prior answer.
            while end > last and lines[end - 1].size == 39:
                end -= 1
            while end > last and lines[end - 1].size == 33:
                end -= 1
        cards.append({"title": redact(clean_text(" ".join(question))), "page": row.page,
                      "blocks": structured_blocks(lines[last:end], redact)})
    return cards, groups


def literal_list_output(source):
    """Resolve a standalone list of strings printed by a simple loop."""
    try:
        statements = ast.parse(source).body
    except SyntaxError:
        return None
    if len(statements) != 2:
        return None
    assignment, loop = statements
    if not (isinstance(assignment, ast.Assign) and len(assignment.targets) == 1
            and isinstance(assignment.targets[0], ast.Name)
            and isinstance(assignment.value, (ast.List, ast.Tuple))
            and isinstance(loop, ast.For) and isinstance(loop.target, ast.Name)
            and isinstance(loop.iter, ast.Name) and loop.iter.id == assignment.targets[0].id
            and not loop.orelse and len(loop.body) == 1 and isinstance(loop.body[0], ast.Expr)):
        return None
    call = loop.body[0].value
    if not (isinstance(call, ast.Call) and isinstance(call.func, ast.Name)
            and call.func.id == "print" and not call.keywords):
        return None
    lines = []
    for item in assignment.value.elts:
        if not isinstance(item, ast.Constant) or not isinstance(item.value, str):
            return None
        words = []
        for arg in call.args:
            if isinstance(arg, ast.Name) and arg.id == loop.target.id:
                words.append(item.value)
            elif isinstance(arg, ast.Constant) and isinstance(arg.value, str):
                words.append(arg.value)
            else:
                return None
        lines.append(" ".join(words))
    return "\n".join(lines)


def attach_rag_outputs(cards, path, redact):
    # Match saved notebook cells to the same examples in the cumulative PDF.
    # PDF line wrapping can split a word or clip the end of a long input line.
    saved = defaultdict(list)
    for notebook in sorted((path.parent / "Updated").glob("*.ipynb")):
        for cell in json.loads(notebook.read_text())["cells"]:
            outputs = cell.get("outputs", [])
            if cell["cell_type"] != "code":
                continue
            source = "".join(cell["source"]).strip()
            if not outputs and "print(" in source and "for " in source:
                printed = literal_list_output(source)
                if printed:
                    outputs = [{"text": printed}]
            if outputs:
                key = "".join(source.split())[:70]
                saved[key].append((source, outputs))

    if not saved:
        return
    # Explanatory chapters repeat fragments. Attach results to the full run.
    def run_coverage(card):
        keys = {"".join(value.split())[:70] for kind, value in card["blocks"] if kind == "code"}
        return len(keys.intersection(saved))

    for card in sorted(cards, key=run_coverage, reverse=True):
        blocks = []
        raw = card["blocks"]
        i = 0
        while i < len(raw):
            kind, value = raw[i]
            i += 1
            if kind != "code":
                blocks.append([kind, value])
                continue
            key = "".join(value.split())[:70]
            if not saved.get(key):
                blocks.append([kind, value])
                continue
            source, outputs = saved[key].pop(0)
            blocks.append(["code", redact(source)])
            for output in outputs:
                data = output.get("data", {})
                if "image/png" in data:
                    blocks.append(["output-png", "".join(data["image/png"]).strip()])
                else:
                    text = "".join(output.get("text", data.get("text/plain", "")))
                    text = re.sub(r"\x1b\[[0-9;]*m", "", text).rstrip()
                    if text:
                        blocks.append(["output", redact(text)])
            # The PDF may also contain a wrapped copy of this same result.
            if i < len(raw) and raw[i] == ["image-text", "__start__\ntool_calling_llm\ntools\n__end__"]:
                i += 1
            if i < len(raw) and raw[i][0] == "code":
                next_text = "".join(raw[i][1].split())[:40]
                normalized = "".join(blocks[-1][1].split())
                if blocks[-1][0] == "output" and next_text and (
                        normalized.startswith(next_text) or
                        (next_text.startswith("====") and "HumanMessage" in next_text)):
                    i += 1
        card["blocks"] = blocks


def rag_study_cards(path, mode, redact):
    lines = pdf_lines(path)
    cards, groups = guide_chapters(lines, redact) if mode == "guide" else interview_cards(lines, redact)
    for card in cards:
        card["blocks"] = [block for block in card["blocks"]
                          if not (block[0] == "code-label" and PROMPT.fullmatch(block[1]))]
    if mode == "guide":
        attach_rag_outputs(cards, path, redact)
    return cards, groups


MCP_CHAPTERS = (
    "MCP foundations and the newsletter project",
    "Why MCP exists",
    "MCP architecture",
    "MCP lifecycle",
    "Connecting hosts to MCP servers",
    "Building a local MCP server",
    "Deploying remote MCP servers",
    "Building MCP clients",
)


def mcp_study_cards(path, redact):
    lines = pdf_lines(path, mcp=True)
    marks = [i for i, row in enumerate(lines)
             if row.size == 37 and re.fullmatch(r"Chapter [1-8]", row.text)]
    if len(marks) != len(MCP_CHAPTERS):
        raise ValueError("Expected eight chapters in the MCP guide")
    cards, groups = [], []
    for chapter, start in enumerate(marks, 1):
        end = marks[chapter] if chapter < len(marks) else len(lines)
        section = [i for i in range(start + 1, end)
                   if lines[i].size == 26 and re.match(rf"^{chapter}\.\d+\s+", lines[i].text)]
        group_start = len(cards)
        for first, last in zip([start, *section], [*section, end]):
            row = lines[first]
            title_end = first + 1
            if first == start:
                while title_end < last and lines[title_end].size == 37:
                    title_end += 1
                title = clean_text(" ".join(line.text for line in lines[first + 1:title_end]))
            else:
                title = re.sub(rf"^{chapter}\.\d+\s+", "", row.text)
                while title_end < last and lines[title_end].size == 26 and nearby(lines[title_end - 1], lines[title_end]):
                    following = lines[title_end].text
                    title = title[:-1] + following if title.endswith("-") and following[:1].islower() else title + " " + following
                    title_end += 1
            body = [line for line in lines[title_end:last]
                    if not re.fullmatch(r"(?:CampusX\s+\d+|\d+\s+CampusX|CampusX)", line.text)]
            if first == marks[0]:
                body = [line for line in lines if line.page == 1] + body
            blocks = structured_blocks(body, redact, heading_size=22)
            if blocks:
                cards.append({"title": redact(title), "page": row.page, "blocks": blocks})
        groups.append({"title": MCP_CHAPTERS[chapter - 1], "scope": "", "start": group_start,
                       "count": len(cards) - group_start})
    return cards, groups
