"""Render the notebook's simulated trace in a responsive, self-contained figure."""
import ast
import hashlib
from html import escape


def draw_trace(source, directory):
    tree = ast.parse(source)
    assignment = next(node for node in tree.body if isinstance(node, ast.Assign)
                      and any(isinstance(t, ast.Name) and t.id == "runs" for t in node.targets))
    runs = ast.literal_eval(assignment.value)
    colors = {"chain": "#91b9ff", "retriever": "#85e6c4", "embedding": "#baabf3", "llm": "#ffbd80"}
    end = max(start + duration for _, _, start, duration, _ in runs)
    limit = max(0.5, (int(end * 2) + 1) / 2)
    axis_y = 76 + len(runs) * 57
    height = axis_y + 52
    parts = [f'''<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="{height}" role="img" aria-labelledby="title desc">
<title id="title">Waterfall view of one trace — the LLM call is the bottleneck</title>
<desc id="desc">Simulated RAG trace. The bars share a time axis. Labels give the run name, duration and type.</desc>
<style>
text {{font-family:system-ui,sans-serif;fill:#eef3fc}}
.heading {{font-size:19px;font-weight:650}} .sub,.tick {{font-size:13px;fill:#b7c5da}}
.name {{font-size:16px;font-weight:550}} .meta {{font-size:14px;fill:#c7d5e7}}
@media(max-width:460px) {{.name {{font-size:13px}} .meta {{font-size:12px;transform:translateY(39px)}}}}
</style>
<rect width="100%" height="100%" fill="#192338"/>
<text x="4%" y="25" class="heading">Waterfall view of one trace</text>
<text x="4%" y="48" class="sub">Simulated timings · the LLM call is the bottleneck</text>''']
    for i in range(int(limit * 2) + 1):
        x = 4 + 92 * (i / 2) / limit
        parts.append(f'<line x1="{x}%" x2="{x}%" y1="76" y2="{axis_y}" stroke="#33435a" stroke-dasharray="2 5"/>')
        parts.append(f'<text x="{x}%" y="{axis_y+20}" class="tick" text-anchor="middle">{i/2:g}</text>')
    for i, (name, depth, start, duration, kind) in enumerate(runs):
        y = 82 + i * 57
        x = 4 + 92 * start / limit
        width = 92 * duration / limit
        parts.append(f'<rect x="3%" y="{y-16}" width="94%" height="21" fill="#192338"/>')
        parts.append(f'<text x="4%" y="{y}" dx="{depth*4}" class="name">{escape(name)}</text>')
        parts.append(f'<text x="96%" y="{y}" class="meta" text-anchor="end">{duration:.2f}s · {escape(kind)}</text>')
        parts.append(f'<rect x="{x}%" y="{y+12}" width="{width}%" height="12" rx="4" fill="{colors[kind]}"/>')
    parts.append(f'<text x="50%" y="{axis_y+43}" class="sub" text-anchor="middle">Elapsed time (s)</text></svg>')
    svg = "\n".join(parts).encode()
    filename = hashlib.sha256(svg).hexdigest()[:24] + ".svg"
    (directory / filename).write_bytes(svg)
    return filename
