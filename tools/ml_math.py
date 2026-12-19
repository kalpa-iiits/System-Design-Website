"""Typeset notebook math before publishing the static reader."""
import json
import re
import subprocess
from functools import cache

from markdown_it import MarkdownIt
from mdit_py_plugins.dollarmath import dollarmath_plugin
from mdit_py_plugins.dollarmath.index import math_block_dollar
from mdit_py_plugins.texmath import texmath_plugin


@cache
def pandoc_version():
    return json.loads(subprocess.check_output(["pandoc", "-t", "json"], input=b""))["pandoc-api-version"]


def typeset_notes(notes, *, parser=None):
    formulas = {}
    md = parser or MarkdownIt("commonmark", {"html": False}).enable("table")
    md.use(dollarmath_plugin, double_inline=True, allow_space=False, allow_labels=False)
    dollar_block = math_block_dollar(allow_labels=False, allow_blank_lines=True)

    def display_block(state, start, end, silent):
        line = state.src[state.bMarks[start] + state.tShift[start]:state.eMarks[start]].strip()
        if "$$" in line[2:] and line.find("$$", 2) != len(line) - 2:
            return False  # A formula followed by prose belongs to the inline parser.
        return dollar_block(state, start, end, silent)

    md.block.ruler.at("math_block", display_block)
    md.use(texmath_plugin, delimiters="brackets")

    def formula(renderer, tokens, index, options, env):
        token = tokens[index]
        display = token.type.startswith("math_block") or token.type == "math_inline_double"
        key = (display, token.content.strip())
        number = formulas.setdefault(key, len(formulas))
        return f'<ml-equation data-index="{number}"></ml-equation>'

    for name in ("math_inline", "math_inline_double", "math_block", "math_block_eqno"):
        md.add_render_rule(name, formula)

    rendered = [md.render(source) for _, source in notes]
    if not formulas:
        return
    # Let Pandoc handle only math tokens. Prose, fenced code, and inline
    # code keep the same escaping and highlighting as the rest of the notes.
    blocks = [{"t": "Para", "c": [{"t": "Math", "c": [
        {"t": "DisplayMath" if display else "InlineMath"}, tex]}]}
        for display, tex in formulas]
    ast = {"pandoc-api-version": pandoc_version(), "meta": {}, "blocks": blocks}
    html = subprocess.check_output(["pandoc", "-f", "json", "-t", "html5", "--mathml", "--wrap=none"],
                                   input=json.dumps(ast), text=True)
    equations = re.findall(r"<p>(.*?)</p>", html, re.S)
    if len(equations) != len(formulas):
        raise ValueError("Unexpected MathML output count")
    for (block, _), content in zip(notes, rendered):
        block[1] = re.sub(r'<ml-equation data-index="(\d+)"></ml-equation>',
                          lambda m: equations[int(m[1])], content)
