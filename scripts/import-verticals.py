#!/usr/bin/env python3
"""One-off importer: split the delivered vertical MD bundles into
content/industry/<slug>/{vertical.md,us.md,eu.md,global.md}."""
import os
import re
import sys

SRC = sys.argv[1:]
ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "content", "industry")

SUMMARY = {
    "healthcare": "HIPAA, GDPR, and the EU AI Act converge on patient data. Evidence of every PHI interaction, at inference time.",
    "government": "FedRAMP, the AI Executive Order, and public-sector transparency duties, enforced at the substrate.",
    "education": "FERPA, COPPA, and student-data rules applied to AI tutoring, admissions, and assessment.",
    "enterprise": "The state patchwork, the EU AI Act, and sectoral law, covered by one enforcement layer.",
    "finance": "GLBA, SOX, DORA, and the SEC AI rules require immutable records of algorithmic decisions.",
    "legal": "Privilege, eDiscovery, and duty of competence when counsel and clients use AI.",
    "ai": "Model providers and deployers face the sharpest edge of the EU AI Act and the coming US crackdown.",
}
ORDER = ["healthcare", "finance", "legal", "government", "enterprise", "education", "ai"]

CTA = {
    "us": "[Request a compliance review](/contact) | [Read the whitepapers](/resources/whitepapers)",
    "eu": "[Request a compliance review](/contact) | [Read the whitepapers](/resources/whitepapers)",
    "global": "[Request a compliance review](/contact) | [Read the whitepapers](/resources/whitepapers)",
}


def clean_heading(line):
    text = re.sub(r"^#{2,4}\s+", "", line).strip()
    return re.sub(r"\*\*", "", text).strip()


def strip_visual_flags(lines):
    out, skipping = [], False
    for line in lines:
        if re.match(r"^\*\*Flag for Visual:?\*\*", line.strip()):
            skipping = True
            continue
        if skipping:
            if line.strip().startswith("-") or not line.strip():
                if not line.strip():
                    skipping = False
                continue
            skipping = False
        out.append(line)
    return out


def normalise(lines, region):
    body = []
    for line in strip_visual_flags(lines):
        stripped = line.strip()
        if stripped == "---":
            continue
        if stripped.startswith("**Toggle:**"):
            continue
        if stripped in ("**Headline:**", "**Subhead:**"):
            continue
        if re.match(r"^#{3,4}\s", line):
            body.append("## " + clean_heading(line))
            continue
        if re.match(r"^\s*\[.+→\]", stripped):
            body.append(CTA[region])
            continue
        body.append(line.rstrip())
    text = "\n".join(body)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    return text + "\n"


def field(lines, label):
    for i, line in enumerate(lines):
        if line.strip() == f"**{label}:**":
            for candidate in lines[i + 1:]:
                if candidate.strip():
                    return re.sub(r"\*\*", "", candidate.strip())
    return ""


def yaml_quote(value):
    return '"' + value.replace('"', "'") + '"'


for path in SRC:
    raw = open(path, encoding="utf-8").read().split("\n")
    # Locate each vertical block.
    starts = [(i, re.match(r"^##\s+\*\*(.+?)\s+Industry Page\*\*", line))
              for i, line in enumerate(raw)]
    starts = [(i, m.group(1)) for i, m in starts if m]
    for index, (line_no, name) in enumerate(starts):
        end = starts[index + 1][0] if index + 1 < len(starts) else next(
            (i for i, line in enumerate(raw[line_no:], line_no)
             if re.match(r"^##\s+\*\*Visual Summary", line)), len(raw))
        block = raw[line_no:end]
        slug = name.strip().lower()
        out_dir = os.path.join(ROOT, slug)
        os.makedirs(out_dir, exist_ok=True)

        region_starts = []
        for i, line in enumerate(block):
            m = re.match(r"^###\s+\*\*(US|EU|Global):", line)
            if m:
                region_starts.append((i, m.group(1).lower()))
        hero = block[:region_starts[0][0]] if region_starts else block
        headline = field(hero, "Headline")
        subhead = field(hero, "Subhead")

        for index_r, (start, region) in enumerate(region_starts):
            stop = region_starts[index_r + 1][0] if index_r + 1 < len(region_starts) else len(block)
            region_lines = block[start:stop]
            title = clean_heading(region_lines[0])
            content = normalise(region_lines[1:], region)
            front = "\n".join([
                "---",
                f"title: {yaml_quote(title)}",
                f"region: {region}",
                f"vertical: {slug}",
                "---",
                "",
            ])
            with open(os.path.join(out_dir, f"{region}.md"), "w", encoding="utf-8") as fh:
                fh.write(front + f"## {title}\n\n" + content)

        meta = "\n".join([
            "---",
            f"name: {yaml_quote(name.strip())}",
            "status: live",
            f"order: {ORDER.index(slug) + 1 if slug in ORDER else 99}",
            f"headline: {yaml_quote(headline)}",
            f"subhead: {yaml_quote(subhead)}",
            f"summary: {yaml_quote(SUMMARY.get(slug, subhead))}",
            "---",
            "",
        ])
        with open(os.path.join(out_dir, "vertical.md"), "w", encoding="utf-8") as fh:
            fh.write(meta)
        print(f"{slug}: {[r for _, r in region_starts]}")
