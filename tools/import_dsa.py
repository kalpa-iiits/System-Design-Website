"""Extract practice cards from the 13 notebook PDFs using Poppler."""
import ast
import json
import re
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET
from itertools import groupby
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOPICS = [
    ("arrays", "Arrays and Strings"), ("sliding-window", "Sliding Window"),
    ("search-sort", "Searching and Sorting"), ("stacks-queues", "Stacks and Queues"),
    ("lists", "Linked Lists"), ("math", "Maths for DSA"), ("trees", "Binary Trees and BSTs"),
    ("heaps", "Heaps"), ("graphs", "Graphs"), ("backtracking", "Recursion and Backtracking"),
    ("dp", "Dynamic Programming"), ("greedy", "Greedy Algorithms"), ("tries", "Tries"),
]

# These independent exercises are notebook cells without their own heading.
UNHEADED_EXERCISES = {
    ("stacks-queues", "Gas Station", "class KQueues:"): ("k-queues", "Implement K Queues in One Array"),
    ("trees", "Insert using level order (like a complete binary tree)", "def inorder(root):"): ("inorder", "Inorder Traversal"),
    ("trees", "Insert using level order (like a complete binary tree)", "def preorder(root):"): ("preorder", "Preorder Traversal"),
    ("trees", "Insert using level order (like a complete binary tree)", "def postorder(root):"): ("postorder", "Postorder Traversal"),
    ("backtracking", "Factorial", "def powerof2(n: int):"): ("power", "Power of Two Using Recursion"),
    ("backtracking", "Factorial", "def climbing_stairs(n):"): ("stairs", "Climbing Stairs Using Recursion"),
    ("backtracking", "Factorial", "def fibonnaci(n):"): ("fib", "Fibonacci Using Recursion"),
    ("backtracking", "Factorial", "def solve(arr, n):"): ("say-digit", "Read Digits Aloud Using Recursion"),
    ("backtracking", "Binary Search using Recursion", "class Solution:"): ("strict-palindrome", "Palindrome Check Using Recursion"),
    ("dp", "Get Minimum Squares", "Ninja is willing to take some time off"): ("tickets", "Minimum Cost for Tickets"),
}


def extract_lines(document):
    fonts = {font.get("id"): (int(font.get("size")), font.get("family"))
             for font in document.findall(".//fontspec")}
    for page in document.findall("page"):
        spans = []
        for node in page.findall("text"):
            left, top = int(node.get("left")), int(node.get("top"))
            if left < 103 or top < 40 or top > int(page.get("height")) - 37:
                continue
            size, family = fonts[node.get("font")]
            text = "".join(node.itertext()).replace("\u00a0", " ")
            spans.append((top, left, size, "Menlo" in family, text))
        for top, row in groupby(sorted(spans, key=lambda span: (span[0], span[1])), key=lambda span: span[0]):
            row = list(row)
            size = max(span[2] for span in row)
            kind = "chapter" if size >= 21 else "title" if size >= 15 else "code" if any(s[3] for s in row) else "text"
            line = ""
            for _, left, _, mono, text in row:
                if kind == "code" and mono:
                    column = max(0, round((left - 114) / 5.86))
                    line += " " * max(0, column - len(line))
                elif line and kind != "code" and not line.endswith(" ") and not text.startswith((" ", ".", ",", ":", ")")):
                    line += " "
                line += text
            if line.strip():
                yield int(page.get("number")), top, kind, line.rstrip()


def read_problems(document, slug):
    problems = []
    previous = None
    heading = ""
    for page, top, kind, text in extract_lines(document):
        if kind == "chapter":
            continue
        if kind == "title":
            if previous and previous[0] == page and previous[2] == "title" and top - previous[1] < 25:
                problems[-1]["title"] += " " + text.strip()
            else:
                problems.append({"title": text.strip(), "page": page, "blocks": []})
            heading = problems[-1]["title"]
        elif problems:
            prefix = "Ninja is willing to take some time off" if text.startswith("Ninja is willing to take some time off") else text
            exercise = UNHEADED_EXERCISES.get((slug, heading, prefix))
            if exercise:
                extra_id, title = exercise
                problems.append({"id": f"{slug}-{extra_id}", "title": title, "page": page, "blocks": []})
            blocks = problems[-1]["blocks"]
            spacing = previous and previous[0] == page and top - previous[1] > (15 if kind == "code" else 21)
            if not blocks or blocks[-1][0] != kind or (spacing and kind == "text"):
                blocks.append([kind, text])
            else:
                blocks[-1][1] += ("\n\n" if spacing else "\n") + text
        previous = page, top, kind
    return problems


def starter_from_code(code):
    """Preserve notebook interfaces while removing function bodies and calls."""
    # Broken or clipped source cells can still supply complete function headers.
    lines = code.splitlines()
    signatures = []
    for index, line in enumerate(lines):
        if not re.match(r"^\s*(?:async )?(?:class|def) \w", line):
            continue
        indent = len(line) - len(line.lstrip())
        signature = line.strip().split(" #", 1)[0].rstrip()
        for following in lines[index + 1:index + 6]:
            if signature.endswith(":"):
                break
            signature += " " + following.strip()
        if not signature.endswith(":"):
            continue
        is_class = signature.startswith("class ")
        if indent > 4 or (is_class and indent):
            continue
        if is_class:
            signature = signature.split("(")[0].rstrip(":") + ":"
        else:
            try:
                definition = ast.parse(signature + "\n    pass").body[0]
                signature = f"def {definition.name}({ast.unparse(definition.args)}):"
            except (ValueError, SyntaxError, AttributeError, IndexError):
                continue
        signatures.append((indent, is_class, signature))

    starter = []
    seen = set()
    current_class = ""
    for index, (indent, is_class, signature) in enumerate(signatures):
        if indent == 0:
            current_class = signature if is_class else ""
        key = (current_class, signature.split("(")[0])
        if key in seen or (indent and not current_class):
            continue
        seen.add(key)
        starter.append(" " * indent + signature)
        if not is_class or index + 1 == len(signatures) or signatures[index + 1][0] == 0:
            starter.append(" " * (indent + 4) + ("pass" if is_class else "raise NotImplementedError"))
        if not is_class:
            starter.append("")
    source = "\n".join(starter).strip()
    try:
        ast.parse(source)
    except SyntaxError:
        return "def solve(*args):\n    raise NotImplementedError\n"
    return source + "\n" if source else "def solve(*args):\n    raise NotImplementedError\n"


def main(directory):
    sources = {int(re.match(r"\d+", path.name)[0]): path for path in directory.glob("*.pdf")
               if re.match(r"\d+", path.name)}
    bank = []
    (ROOT / "dsa-sources").mkdir(exist_ok=True)
    for number, (slug, title) in enumerate(TOPICS, 1):
        source = sources[number]
        relative_path = f"dsa-sources/{number:02d}-{slug}.pdf"
        destination = ROOT / relative_path
        if source.resolve() != destination.resolve():
            shutil.copyfile(source, destination)
        xml = subprocess.check_output(["pdftohtml", "-xml", "-zoom", "1", "-i", "-stdout", str(source)])
        problems = read_problems(ET.fromstring(xml), slug)
        index = 0
        for problem in problems:
            if "id" not in problem:
                index += 1
                problem["id"] = f"{slug}-{index}"
            blocks = problem.pop("blocks")
            first_code = next((i for i, block in enumerate(blocks) if block[0] == "code"), len(blocks))
            problem["description"] = [block[1].strip() for block in blocks[:first_code]]
            problem["reference"] = [[kind, text.strip("\n")] for kind, text in blocks[first_code:]]
            code = "\n".join(text for kind, text in blocks if kind == "code")
            problem["starter"] = starter_from_code(code)
        bank.append({"id": slug, "title": title, "source": relative_path, "problems": problems})
    (ROOT / "dsa-data.js").write_text(
        "// Generated from the 13 notebook PDFs by tools/import_dsa.py.\n"
        + "const dsaTopics = " + json.dumps(bank, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(Path(sys.argv[1]))
