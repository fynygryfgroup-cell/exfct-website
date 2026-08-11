#!/usr/bin/env python3
"""One-off importer: normalise the delivered whitepaper MD into content/whitepapers/."""
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "whitepapers")

# slug -> (source path, title, order, published, fallback abstract)
SPECS = {
    "regulatory-theatre": ("Regulatory Theatre", 1, "2026-07-14",
                           "How political compromise created the compliance gap"),
    "cost-of-inaction": ("The Cost of Inaction", 2, "2026-07-21",
                         "A global analysis of AI compliance penalties and the business case for pre-enforcement architecture"),
    "inference-time-enforcement": ("Inference-Time Enforcement", 3, "2026-07-28",
                                   "The architecture of active compliance versus passive monitoring"),
    "structural-compliance": ("The Structural Compliance Imperative", 4, "2026-07-30",
                              "Why policy documents will not survive discovery"),
}

DROP_SECTIONS = ("TABLE OF CONTENTS",)


def yaml_quote(value):
    return '"' + value.replace("\\", "").replace('"', "'") + '"'


def normalise(raw):
    lines = raw.split("\n")
    out = []
    skipping = False
    abstract = []
    capturing_abstract = False
    for line in lines:
        if re.match(r"^#\s", line):
            continue
        heading = re.match(r"^(#{2,3})\s+(.+?)\s*$", line)
        if heading:
            name = re.sub(r"\*\*", "", heading.group(2)).strip().upper()
            skipping = any(name.startswith(drop) for drop in DROP_SECTIONS)
            capturing_abstract = name.startswith("EXECUTIVE SUMMARY")
            if skipping or capturing_abstract:
                continue
        if skipping:
            continue
        if capturing_abstract:
            abstract.append(line)
            continue
        out.append(line.rstrip())
    body = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip()
    return body + "\n", re.sub(r"\n{3,}", "\n\n", "\n".join(abstract)).strip()


for path in sys.argv[1:]:
    name = os.path.basename(path)
    slug = next((s for s in SPECS if s.split("-")[0] in name and s.split("-")[1] in name), None)
    if slug is None:
        raise SystemExit(f"no slug mapping for {name}")
    title, order, published, subtitle = SPECS[slug]
    body, abstract = normalise(open(path, encoding="utf-8").read())
    if not abstract:
        abstract = subtitle
    front = "\n".join([
        "---",
        f"title: {yaml_quote(title)}",
        f"subtitle: {yaml_quote(subtitle)}",
        f"order: {order}",
        f"published: {published}",
        "abstract: |",
        *[f"  {line}" for line in abstract.split("\n")],
        "---",
        "",
    ])
    os.makedirs(ROOT, exist_ok=True)
    with open(os.path.join(ROOT, f"{slug}.md"), "w", encoding="utf-8") as fh:
        fh.write(front + body)
    print(f"{slug}: {len(body.split())} words, abstract {len(abstract.split())} words")
