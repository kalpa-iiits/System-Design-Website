"""Extract embedded chart, screenshot, and diagram text and export original MCP figures."""

import base64
import hashlib
import io
import os
import re
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from xml.etree import ElementTree

from PIL import Image, ImageOps

IMAGE_SUFFIXES = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"}
CACHE = Path(tempfile.gettempdir()) / "system-atlas-image-text-v1"
CACHE.mkdir(exist_ok=True)
SVG_TEXT = {"text", "title", "desc"}
OCR = ThreadPoolExecutor(max_workers=min(7, os.cpu_count() or 1))

# Visually checked labels, with tabs separating labels that share a diagram element.
MCP_DIAGRAM_TEXT = {
    "50c9442298804a993abdb28b1a96d3e614b715694265b9df640d33f9af554733": "\n".join((
        "Parallel Task Execution",
        "Sequential (Without MCP)\tGitHub Task\tSlack Task",
        "Parallel (With MCP)\tGitHub Task\tSlack Task",
    )),
    "bd5a9e05464fcd0bda2c13d5330a3dde30f9405736ff245bc926adf0017a4b9b": "\n".join((
        "The Vital Role of the MCP Client Layer in Architecture: Protocol Abstraction and Data Conversion",
        "Host Logic (Application Orchestration)\tLLM (Large Language Model)\tMCP Client (Protocol Bridge)\tMCP Server (External Tool/Data Source)",
        "User Prompt + Context",
        "Need Tool: 'DataFetch'",
        "Execute 'DataFetch' Request (High-Level)",
        "Why Client?\tLanguage Translation & Protocol Handling\tConverts high-level Host/LLM requests into standardized JSON-RPC 2.0 format for the Server. Manages transport details (e.g., stdio, SSE).",
        "JSON-RPC Request: 'tools/call' {name: 'DataFetch'}...",
        "JSON-RPC Response: {result: {...data...}}",
        "Tool Result: {...data...} (Structured Object)",
        "Why Client?\tRequest/Response Conversion\tTranslates standardized JSON-RPC responses from the Server into structured data objects for the Host/LLM to use as context.",
        "Context with Tool Result",
        "Final Response",
    )),
    "73044248912a8079fdca06779a3b8563b1bfab801d7b2b29acb89f11bba686f5": "\n".join((
        "AI Model (e.g., Claude)",
        "Context & Tool Requests",
        "Data & Results",
        "Model Context Protocol (MCP)\tUniversal Adapter / Standardized Interface",
        "External Tools / APIs",
        "GitHub\tCode Repositories & Workflows",
        "Gmail\tEmail & Communication",
        "Web Search\tReal-time Information",
    )),
    "da039db3dff47f37277d1524f8dae7a81ae6a9e75868db916064757cdcaa252a": "\n".join((
        "USER INTERFACE\tClaude Desktop App",
        "Interacts with",
        "MCP LAYER\tMCP HOST\tMCP Client",
        "Discovers & Calls",
        "MCP SERVERS",
        "GitHub Server\tTools & Resources\tAccesses API/Data\tGitHub",
        "Google Drive Server\tTools & Resources\tAccesses API/Data\tGoogle Drive",
        "Gmail Server\tTools & Resources\tAccesses API/Data\tGmail",
        "Database Server\tTools & Resources\tAccesses API/Data\tDatabase (e.g., PostgreSQL)",
        "Weather API Server\tTools & Resources\tAccesses API/Data\tWeather Service",
        "EXTERNAL SERVICES",
    )),
    "d5c22afd290e4b9d0e8d3d49964387277b03997dbffed814894e18b477ac8725": "\n".join((
        "Video 1: The Why\tFocus on the problem MCP solves: AI isolation, fragmented integrations, lack of context.\tConceptual Foundation",
        "Video 2: The What\tExplains MCP as a universal open standard and its client-server architecture.\tArchitectural Understanding",
        "Video 3: The How\tDemonstrates building and connecting MCP servers to AI hosts like Claude Desktop, using SDKs.\tPractical Implementation",
    )),
}
RAG_TOOL_GRAPH = "__start__\ntool_calling_llm\ntools\n__end__"
VERIFIED_IMAGE_TEXT = {
    "d806b6a4328f885092cc4719a35a57abe2edd0fc02977b22b579f0214180391e": RAG_TOOL_GRAPH,
    "74ac04ec7ba1a64784213d13df92d9848c124304addc62eb126173ee9390bd5f": RAG_TOOL_GRAPH,
    **MCP_DIAGRAM_TEXT,
}


def image_bytes(media):
    for mime in ("image/svg+xml", "image/png", "image/jpeg", "image/webp", "image/gif"):
        if mime in media:
            value = media[mime]
            value = value if isinstance(value, str) else "".join(value)
            if mime == "image/svg+xml":
                return value.encode()
            try:
                return base64.b64decode(value)
            except ValueError:
                return b""
    return b""


def image_from_url(url, directory):
    if not isinstance(url, str):
        return b""
    if url.startswith("data:image/"):
        header, _, body = url.partition(",")
        if not header.endswith(";base64"):
            return b""
        try:
            return base64.b64decode(body)
        except ValueError:
            return b""
    if re.match(r"^[\w+.-]+:|^/|^//", url):
        return b""
    candidate = (directory / url.split("#")[0]).resolve()
    if candidate.is_relative_to(directory.resolve()) and candidate.suffix.lower() in IMAGE_SUFFIXES and candidate.is_file():
        return candidate.read_bytes()
    return b""


def svg_text(data):
    root = ElementTree.fromstring(data)
    if root.tag.rsplit("}", 1)[-1] != "svg":
        return ""
    return "\n".join(
        "".join(node.itertext()).strip()
        for node in root.iter()
        if node.tag.rsplit("}", 1)[-1] in SVG_TEXT and "".join(node.itertext()).strip()
    )


def read_image_text(data):
    if not data:
        return "", ""
    digest = hashlib.sha256(data).hexdigest()
    if digest in VERIFIED_IMAGE_TEXT:
        return digest, VERIFIED_IMAGE_TEXT[digest]
    cached = CACHE / digest
    if cached.is_file():
        return digest, cached.read_text(encoding="utf-8")
    result = ""
    if data.lstrip().startswith(b"<"):
        try:
            result = svg_text(data)
        except ElementTree.ParseError:
            pass
        if not result:
            # Vector graphics may store label glyphs as outlines rather than text.
            # Block external resources prior to running the SVG renderer.
            if re.search(rb"(?:href|src)\s*=\s*[\"']\s*(?!#|data:)[^\"']+", data, re.I) or re.search(rb"@import|url\s*\(\s*[^#]", data, re.I):
                data = b""
            if data:
                rendered = subprocess.run(
                    ["rsvg-convert", "--zoom", "2"], input=data, stdout=subprocess.PIPE,
                    stderr=subprocess.DEVNULL, timeout=20, check=False,
                )
                data = rendered.stdout if rendered.returncode == 0 else b""
    if not result and data:
        try:
            with Image.open(io.BytesIO(data)) as original:
                image = ImageOps.exif_transpose(original).convert("RGBA")
                if image.width >= 32 and image.height >= 20:
                    canvas = Image.new("RGBA", image.size, "white")
                    canvas.alpha_composite(image)
                    image = ImageOps.autocontrast(canvas.convert("L"), cutoff=1)
                    if max(image.size) < 1500:
                        scale = min(2, 1500 / max(image.size))
                        image = image.resize(tuple(round(side * scale) for side in image.size), Image.Resampling.LANCZOS)
                    elif max(image.size) > 3400:
                        image.thumbnail((3400, 3400), Image.Resampling.LANCZOS)
                    png = io.BytesIO()
                    image.save(png, format="PNG")
                    completed = subprocess.run(
                        ["tesseract", "stdin", "stdout", "-l", "eng", "--psm", "11"],
                        input=png.getvalue(), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                        env={**os.environ, "OMP_THREAD_LIMIT": "1"}, timeout=30,
                    )
                    if completed.returncode == 0:
                        result = completed.stdout.decode("utf-8").strip()
        except (OSError, ValueError, subprocess.TimeoutExpired):
            pass
    if not re.search(r"\w{2,}", result):
        result = ""
    with tempfile.NamedTemporaryFile(dir=CACHE, delete=False) as temporary:
        temporary.write(result.encode())
    Path(temporary.name).replace(cached)
    return digest, result


def pdf_image_blocks(path, figure_directory=None, positions=None):
    listing = subprocess.check_output(["pdfimages", "-list", str(path)], text=True)
    images, masks = {}, {}
    for line in listing.splitlines()[2:]:
        fields = line.split()
        if len(fields) < 5:
            continue
        page, index, width, height = (int(fields[i]) for i in (0, 1, 3, 4))
        if fields[2] == "image" and width >= 32 and height >= 20:
            images[index] = (page, width, height)
        elif fields[2] in ("smask", "mask") and images.get(index - 1) == (page, width, height):
            masks[index - 1] = index
    if not images:
        return {}
    if figure_directory is not None:
        figure_directory.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        prefix = str(Path(directory) / "image")
        subprocess.run(["pdfimages", "-png", str(path), prefix], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        files = {int(file.stem.rsplit("-", 1)[1]): file for file in Path(directory).glob("image-*.png")}
        jobs = [(index, file, OCR.submit(lambda path: read_image_text(path.read_bytes()), file))
                for index, file in sorted(files.items()) if index in images]
        pages, seen = {}, set()
        for index, file, job in jobs:
            page, width, height = images[index]
            locations = positions.get((page, width, height)) if positions is not None else None
            y = locations.popleft() if locations else None
            digest, text = job.result()
            if digest in seen:
                continue
            # Smaller images are usually icons or branding.
            figure_size = (width >= 360 and height >= 75) or (width >= 230 and height >= 375)
            is_figure = figure_directory is not None and figure_size
            if is_figure:
                filename = f"figure-{index:03d}.webp"
                with Image.open(file) as image:
                    drawing = image.convert("RGB")
                    if index in masks:
                        with Image.open(files[masks[index]]) as mask:
                            # PDF backgrounds are white in the source guide.
                            drawing = Image.composite(drawing, Image.new("RGB", image.size, "white"), mask.convert("L"))
                    drawing.save(figure_directory / filename, lossless=True)
                pages.setdefault(page, []).append(("diagram", filename, y))
            if text:
                kind = "verified-image-text" if digest in MCP_DIAGRAM_TEXT else "image-text"
                pages.setdefault(page, []).append((kind, text, y if is_figure else None))
            if is_figure or text:
                seen.add(digest)
        return pages


def transcribe_blocks(blocks):
    tasks = iter([OCR.submit(read_image_text, value) for kind, value in blocks if kind == "image"])
    seen, result = set(), []
    for kind, value in blocks:
        if kind != "image":
            result.append((kind, value))
            continue
        digest, text = next(tasks).result()
        if text and digest not in seen:
            result.append(("image-text", text))
            seen.add(digest)
    return result
