"""Recover semantic table cells from the PDF's vector grid and Poppler text."""
from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
import subprocess
from xml.etree import ElementTree

import pypdfium2 as pdfium
from pypdfium2 import raw

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "System_design_final.pdf"


def aligned_positions(values):
    groups = []
    for value in sorted(values):
        if not groups or value - groups[-1][-1] > 2:
            groups.append([])
        groups[-1].append(value)
    return [sum(group) / len(group) for group in groups]


def table_grids(page):
    _, height = page.get_size()
    horizontal, vertical, fills = [], [], []
    for path in page.get_objects(filter=(raw.FPDF_PAGEOBJ_PATH,)):
        left, bottom, right, top = path.get_bounds()
        y0, y1 = height - top, height - bottom
        width, depth = right - left, y1 - y0
        if width >= 18 and .1 <= depth <= 2.6:
            horizontal.append((left, right, (y0 + y1) / 2))
        elif depth >= 11 and .1 <= width <= 2.6:
            vertical.append(((left + right) / 2, y0, y1))
        elif width >= 18 and 12 <= depth < 240:
            fills.append((left, right, y0, y1))

    neighbors = defaultdict(set)
    for i, (left, right, y) in enumerate(horizontal):
        for j, (x, top, bottom) in enumerate(vertical):
            if left - 1.5 <= x <= right + 1.5 and top - 1.5 <= y <= bottom + 1.5:
                neighbors[i].add(j + len(horizontal))
                neighbors[j + len(horizontal)].add(i)
    grids, visited = [], set()
    for node in neighbors:
        if node in visited:
            continue
        todo, xs, ys = [node], [], []
        while todo:
            item = todo.pop()
            if item in visited:
                continue
            visited.add(item)
            todo.extend(neighbors[item] - visited)
            if item < len(horizontal):
                ys.append(horizontal[item][2])
            else:
                xs.append(vertical[item - len(horizontal)][0])
        xs, ys = aligned_positions(xs), aligned_positions(ys)
        if len(xs) < 3 or len(ys) < 3 or len(xs) > 9:
            continue
        if min(b - a for a,b in zip(xs,xs[1:])) < 12 or min(b - a for a,b in zip(ys,ys[1:])) < 9:
            continue
        has_header = any(abs(y0 - ys[0]) <= 2 and abs(y1 - ys[1]) <= 2
                         and xs[0] - 2 <= left < right <= xs[-1] + 2 for left,right,y0,y1 in fills)
        grids.append((xs,ys,has_header))
    return sorted(grids,key=lambda grid: grid[1][0])


def significant(text):
    return re.sub(r"[\s\u200b]+","",text)


def extract_rows(grid, layout):
    xs, ys, header = grid
    cells = [[[] for _ in xs[1:]] for _ in ys[1:]]
    for node in layout.findall(".//{*}word"):
        left = float(node.get("xMin"))
        top, bottom = float(node.get("yMin")), float(node.get("yMax"))
        center = (top + bottom) / 2
        content = "".join(node.itertext()).replace("\u200b","")
        col, row = bisect_right(xs,left) - 1,bisect_right(ys,center) - 1
        if 0 <= row < len(cells) and 0 <= col < len(cells[row]) and content.strip():
            cells[row][col].append((bottom,left,content.strip()))
    rows = [[" ".join(string for _,_,string in sorted(cell,key=lambda part:(round(part[0] / 2.5),part[1])))
             for cell in row] for row in cells]
    return header,[row for row in rows if any(row)]


def locate_raw_rows(lines, rows):
    """Only replace layout text when every source character is accounted for."""
    target = Counter(significant("".join(cell for row in rows for cell in row)))
    length = target.total()
    if length < 7:
        return None
    nonempty = [(i,significant(line)) for i,line in enumerate(lines) if significant(line)]
    sizes = [0]
    for _, characters in nonempty:
        sizes.append(sizes[-1] + len(characters))
    for start in range(len(nonempty)):
        end = bisect_left(sizes,sizes[start] + length)
        if end == len(sizes) or sizes[end] != sizes[start] + length:
            continue
        if Counter("".join(chars for _,chars in nonempty[start:end])) == target:
            return nonempty[start][0],nonempty[end - 1][0]
    return None


def export():
    bbox = subprocess.check_output(["pdftotext","-bbox-layout",str(PDF),"-"])
    layout = ElementTree.fromstring(bbox).findall(".//{*}page")
    source = subprocess.check_output(["pdftotext","-layout",str(PDF),"-"],text=True).removesuffix("\f").split("\f")
    output = {}
    detected = 0
    with pdfium.PdfDocument(PDF) as pdf:
        for index,(text,xml_page) in enumerate(zip(source,layout)):
            lines = text.replace("\u200b","").strip("\n").splitlines()
            page = pdf[index]
            try:
                grids = table_grids(page)
            finally:
                page.close()
            detected += len(grids)
            tables = []
            for grid in grids:
                header,rows = extract_rows(grid,xml_page)
                span = locate_raw_rows(lines,rows)
                if span:
                    tables.append([*span,header,rows])
            if tables:
                output[index + 1] = sorted(tables,key=lambda table:table[0])
    data = "\n".join(f"  {page}: {json.dumps(tables,ensure_ascii=False)}," for page,tables in output.items())
    (ROOT / "source-tables.js").write_text(f"// Tables extracted from the bundled PDF's vector grid.\nconst sourceTables = {{\n{data}\n}};\n",encoding="utf-8")
    print(f'Imported {sum(map(len,output.values()))} / {detected} detected table grids on {len(output)} PDF pages.')


if __name__ == "__main__":
    export()
