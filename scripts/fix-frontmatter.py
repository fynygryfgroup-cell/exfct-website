#!/usr/bin/env python3
"""
Fix malformed YAML frontmatter in markdown files.
Only processes --- at the start of the file (opening delimiter)
and --- that closes the frontmatter (closing delimiter).
"""
import os
import re
import sys

CONTENT_DIR = "content"

def fix_frontmatter(filepath):
    """Fix frontmatter in a single file."""
    with open(filepath, 'r') as f:
        lines = f.readlines()
    
    if not lines:
        return None
    
    modified = False
    
    # Fix opening delimiter (first line)
    if lines and lines[0].startswith('---'):
        # If opening --- doesn't end with newline, add one
        if not lines[0].endswith('\n'):
            lines[0] = lines[0] + '\n'
            modified = True
        # If opening --- is followed by content on same line (---title:)
        if len(lines[0].strip()) > 3:  # More than just ---
            # Split the line: ---rest -> ---\nrest
            content_after = lines[0][3:]
            lines[0] = '---\n'
            lines.insert(1, content_after)
            modified = True
    
    # Find closing delimiter
    closing_line_idx = None
    for i, line in enumerate(lines):
        if line.strip() == '---':
            closing_line_idx = i
            break
    
    if closing_line_idx is not None and closing_line_idx > 0:
        # Check if there's content on the same line as closing ---
        # (shouldn't happen if it's a proper line, but check anyway)
        if not lines[closing_line_idx].endswith('\n'):
            lines[closing_line_idx] = lines[closing_line_idx] + '\n'
            modified = True
        
        # Check if the line before closing --- ends with content without newline
        if closing_line_idx > 0:
            prev_line = lines[closing_line_idx - 1]
            # If previous line doesn't end with newline, it's part of the same line
            if not prev_line.endswith('\n'):
                # This means we have: ..."--- or ...--- on the same line
                # Need to insert newline before ---
                combined = lines[closing_line_idx - 1] + lines[closing_line_idx]
                # Split at the ---
                parts = combined.rsplit('---', 1)
                if len(parts) == 2:
                    lines[closing_line_idx - 1] = parts[0] + '\n'
                    lines[closing_line_idx] = '---\n'
                    modified = True
    
    if modified:
        return ''.join(lines)
    return None

def main():
    """Process all markdown files in content directory."""
    fixed_count = 0
    
    for root, dirs, files in os.walk(CONTENT_DIR):
        for file in files:
            if file.endswith('.md'):
                filepath = os.path.join(root, file)
                result = fix_frontmatter(filepath)
                if result:
                    with open(filepath, 'w') as f:
                        f.write(result)
                    print(f"✓ Fixed: {filepath}")
                    fixed_count += 1
    
    print(f"\n✅ Fixed {fixed_count} files")
    return 0

if __name__ == "__main__":
    sys.exit(main())
