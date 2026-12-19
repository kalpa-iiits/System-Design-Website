"""Build the 20-topic ML syllabus and interview bank from the imported notes."""
import hashlib
import json
import re

from bs4 import BeautifulSoup

# Keep the main notebook for each subject and the complementary practicals.
# The forest-fire project, boosting notebook and NLP case studies also have
# duplicate exports in other folders.
TOPICS = [
    ("Statistics", [2]), ("Probability", [5]), ("Inferential Statistics", [6]),
    ("Feature Engineering", [8]), ("Exploratory Data Analysis", [9]),
    ("Introduction to ML and Linear Regression", [12, 17, 18, 15, 16, 19, 10]),
    ("Support Vector Machines", [20]), ("Naive Bayes and K-Nearest Neighbors", [21]),
    ("Decision Trees", [22]), ("Logistic Regression", [23]), ("Random Forest", [24]),
    ("AdaBoost", [25]), ("Gradient Boosting", [27]), ("XGBoost", [28]),
    ("Unsupervised Machine Learning", [29]),
    ("Natural Language Processing", [30, 31, 32, 33, 34, 35, 36, 37, 38]),
    ("Deep Learning", [44]), ("NLP with Deep Learning", [45]),
    ("Advanced Deep Learning and NLP", [46]), ("Transformers", [47, 48]),
]


def read_blocks(output, number):
    data = (output / f"ml-{number}.js").read_text().split(", ", 1)[1]
    return [block for section in json.loads(data.removesuffix(");\n")) for block in section]


def plain(markup):
    return BeautifulSoup(markup, "html.parser").get_text(" ", strip=True)


def guide_cards(blocks, fallback):
    title, body = fallback, []
    main_headings = sum(kind == "markdown" and value.lstrip().startswith("<h1>") for kind, value in blocks)
    level = "1" if main_headings >= 4 else "[12]"
    for kind, value in blocks:
        heading = re.match(rf"\s*<h({level})>(.*?)</h\1>\s*", value, re.S) if kind == "markdown" else None
        if heading:
            if body:
                yield {"title": title, "blocks": body}
            title, body = plain(heading[2]), []
            value = value[heading.end():]
        if value.strip():
            body.append([kind, value])
    if body:
        yield {"title": title, "blocks": body}


def interview_cards(output):
    groups, cards = [], []
    active = None
    for kind, value in read_blocks(output, 49):
        parts = re.split(r"(<h[23]>.*?</h[23]>)", value, flags=re.S) if kind == "markdown" else [value]
        for part in parts:
            if kind == "markdown" and part.startswith("<h2>"):
                scope, _, title = plain(part).partition(" — ")
                groups.append({"title": title or scope, "scope": scope, "start": len(cards), "count": 0})
                active = None
            elif kind == "markdown" and re.match(r"<h3>Q\d+[.:]", part):
                active = {"title": re.sub(r"^Q\d+[.:]\s*", "", plain(part)), "blocks": []}
                cards.append(active)
                groups[-1]["count"] += 1
            elif active and part.strip():
                active["blocks"].append([kind, part])
    return cards, groups


def write_ml_curriculum(output, sources):
    names = {item["id"]: item["title"] for item in sources}
    guide, groups = [], []
    for number, (title, notebooks) in enumerate(TOPICS, 1):
        start = len(guide)
        seen = set()
        for notebook in notebooks:
            for card in guide_cards(read_blocks(output, notebook), names[f"ml-{notebook}"]):
                # Identical content can recur under differently numbered headings.
                text = json.dumps(card["blocks"], ensure_ascii=False)
                key = hashlib.sha256(re.sub(r"<h([1-6])>\d+[.)]\s*", r"<h\1>", text).encode()).digest()
                if key not in seen:
                    guide.append(card)
                    seen.add(key)
        groups.append({"title": f"{number}. {title}", "scope": "", "start": start, "count": len(guide)-start})
    questions, interview_groups = interview_cards(output)
    items, files = [], []
    for mode, title, cards, sections in [
        ("guide", "Machine Learning", guide, groups),
        ("interview", "ML interview questions", questions, interview_groups),
    ]:
        identifier = "ml-" + mode
        path = output / (identifier + ".js")
        path.write_text(f"aiSourceContent.set({json.dumps(identifier)}, {json.dumps(cards, ensure_ascii=False)});\n")
        items.append({"id": identifier, "title": title, "mode": mode, "count": len(cards),
                      "groups": sections, "cards": [{"title": card["title"]} for card in cards]})
        files.append(path)
    return items, files
