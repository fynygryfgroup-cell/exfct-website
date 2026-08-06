#!/usr/bin/env python3
"""One-off importer: split the delivered blog corpus into content/blog/<slug>.md.

Source format is plain text: a quarter banner, then repeating
`<Month DD, YYYY>` / `H1: TITLE` / `H2: SECTION` blocks, with label-prefixed
lines standing in for bullet lists and a trailing `CTA` block.
"""
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "blog")

DATE = re.compile(r"^([A-Z][a-z]+ \d{1,2}, \d{4})$")
QUARTER = re.compile(r"^Q([1-4]):\s*(.+?)\s*\(")
LABEL = re.compile(r"^([A-Z][A-Za-z0-9 /’'\-\(\)\.]{2,48}):\s+(\S.*)$")
MONTHS = ["January", "February", "March", "April", "May", "June", "July",
          "August", "September", "October", "November", "December"]

CATEGORIES = {
    "1": "Foundation",
    "2": "Technical",
    "3": "Return on Investment",
    "4": "Thought Leadership",
}

STOPWORDS = {"the", "a", "an", "and", "or", "of", "for", "to", "in", "on", "is", "how", "why", "what", "it"}


def iso(date_text):
    month, day, year = re.match(r"([A-Za-z]+) (\d{1,2}), (\d{4})", date_text).groups()
    return f"{year}-{MONTHS.index(month) + 1:02d}-{int(day):02d}"


def slugify(title):
    words = re.sub(r"[^a-z0-9\s-]", "", title.lower()).split()
    kept = [w for w in words if w not in STOPWORDS][:8] or words[:8]
    return "-".join(kept)


def titlecase(text):
    """Headings and titles ship as delivered — the design system uppercases them."""
    return text.strip()


def render_body(lines):
    out = []
    pending_list = False
    index = 0
    while index < len(lines):
        line = lines[index].rstrip()
        stripped = line.strip()
        if not stripped:
            out.append("")
            pending_list = False
            index += 1
            continue
        if stripped == "CTA":
            cta = lines[index + 1].strip() if index + 1 < len(lines) else "DOWNLOAD THE FRAMEWORK"
            out.extend(["", f"[{titlecase(cta)}](/resources/whitepapers)"])
            index += 2
            continue
        if stripped.startswith("H2:"):
            out.extend(["", "## " + titlecase(stripped[3:].strip()), ""])
            pending_list = False
            index += 1
            continue
        if stripped.startswith("H3:"):
            out.extend(["", "### " + titlecase(stripped[3:].strip()), ""])
            pending_list = False
            index += 1
            continue
        match = LABEL.match(stripped)
        if match and len(match.group(2).split()) > 2:
            if not pending_list and out and out[-1]:
                out.append("")
            out.append(f"- {match.group(1)}: {match.group(2)}")
            pending_list = True
            index += 1
            continue
        if pending_list:
            out.append("")
            pending_list = False
        out.append(stripped)
        index += 1
    text = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip()
    return text + "\n"


def first_paragraph(body):
    for block in body.split("\n\n"):
        block = block.strip()
        if block and not block.startswith(("#", "-", "[")):
            return block
    return ""


def excerpt(body, limit=240):
    text = first_paragraph(body)
    if len(text) <= limit:
        return text
    cut = text[:limit]
    stop = cut.rfind(". ")
    return (cut[:stop + 1] if stop > 80 else cut.rstrip() + "…").strip()


def yaml_quote(value):
    return '"' + value.replace('"', "'") + '"'


def main(paths):
    os.makedirs(ROOT, exist_ok=True)
    written = 0
    for path in paths:
        lines = open(path, encoding="utf-8").read().split("\n")
        quarter = "1"
        posts = []
        current = None
        for index, line in enumerate(lines):
            quarter_match = QUARTER.match(line.strip())
            if quarter_match:
                quarter = quarter_match.group(1)
                continue
            if DATE.match(line.strip()) and index + 1 < len(lines) and lines[index + 1].startswith("H1:"):
                if current:
                    posts.append(current)
                current = {
                    "date": iso(line.strip()),
                    "title": titlecase(lines[index + 1][3:].strip()),
                    "quarter": quarter,
                    "lines": [],
                }
                continue
            if current and line.startswith("H1:"):
                continue
            if current is not None:
                current["lines"].append(line)
        if current:
            posts.append(current)

        for post in posts:
            body = render_body(post["lines"])
            slug = slugify(post["title"])
            front = "\n".join([
                "---",
                f"title: {yaml_quote(post['title'])}",
                f"date: {post['date']}",
                f"category: {yaml_quote(CATEGORIES[post['quarter']])}",
                f"excerpt: {yaml_quote(excerpt(body))}",
                "---",
                "",
            ])
            with open(os.path.join(ROOT, f"{slug}.md"), "w", encoding="utf-8") as fh:
                fh.write(front + body)
            written += 1
            print(f"{post['date']}  {slug}")
    print(f"{written} posts")


main(sys.argv[1:])
