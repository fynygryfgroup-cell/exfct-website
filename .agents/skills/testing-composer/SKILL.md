---
name: testing-composer
description: Test The Composer JSON generator UI at /composer. Use when verifying Composer form, block types, mode switching, or JSON export.
---

# Testing The Composer

## Overview
The Composer is a 3-pane visual JSON generator at `/composer` that builds `GenerationRequest` JSON manifests. It uses react-hook-form + Zod validation with a dark-themed Foxstar layout.

## Environment Setup

### Dev Mode Caveat
Dev mode (`npm run dev`) might fail with a 500 error on all pages due to a `[VANGUARD_INTAKE_URL]` placeholder in `GlobalFrame.tsx`. If this happens, use the Cloudflare Pages preview deployment instead — the static build works fine.

### Getting a Preview URL
Push your branch and check the Cloudflare Pages deployment. The preview URL format is `https://<hash>.rtfct-website.pages.dev/composer`.

## Test Procedure

### Test 1: Primary E2E Flow
1. Navigate to `/composer`
2. Verify 3-pane layout: left sidebar (SECTIONS + Add Section), center canvas (default Introduction section with Welcome heading + rich text), right pane (LIVE JSON PREVIEW)
3. Verify header: "THE COMPOSER" title, Blocks/Content/Details tabs, Save + Export JSON buttons
4. Click "Add Section" — new section card appears in canvas
5. Click "Heading" button in the new section — heading block editor appears
6. Type "Hello World" in the heading input
7. Verify live JSON preview updates with `"content": "Hello World"`
8. Click "Export JSON" — file downloads as `{project_code}.json` (default: `PROJ-2026.json`)
9. Verify downloaded JSON has all required top-level keys: `$schema`, `schema_version`, `request_meta`, `organization`, `intent`, `brand_context`, `user_inputs`, `assets`, `generation_plan`, `publishing_plan`

### Test 2: Mode Switching
1. Click "Details" tab
2. Verify sidebar shows ORGANIZATION fields (Org ID, Business Unit, Department, Cost Center, Project Code) and BRAND CONTEXT fields (Brand System, Brand Version, Theme, Locale)
3. Verify default values: org_default, marketing, creative, CC-001, PROJ-2026, prague, 2026.1, default, en-US
4. Click "Blocks" tab — sidebar reverts to SECTIONS view

### Test 3: List Block
1. Click "List" button in any section
2. Verify LIST block appears with "LIST ITEMS" label and "+ Add Item" button
3. Type content in the first item input
4. Click "+ Add Item" — second bullet input appears
5. Verify JSON preview shows `"block_type": "list"` with `"items"` array

### Test 4: request_meta regenerates per export (idempotency)
The live JSON preview renders `watch()` (form state, initialized once at mount), so it shows mount-time `request_id`/`idempotency_key` — NOT the per-export values. Those are only generated inside `onExport`, so you MUST verify against downloaded files, not the preview.
1. Type any heading, click "Export JSON" (file #1)
2. Edit the heading (e.g. append text), click "Export JSON" again (file #2)
3. Compare the two downloaded files. Expect: `request_meta.idempotency_key`, `request_id`, and `submitted_at` all DIFFER between exports (both UUIDs valid), while file #2 reflects the live edit. Identical keys ⇒ per-export regeneration is broken.

## Key Assertions
- Exported JSON must pass Zod schema validation (all 10 top-level keys present)
- `request_id` and `idempotency_key` are valid UUIDs
- Export generates fresh `request_meta` (new IDs and timestamp) on each export — verify by diffing two downloaded files, not the live preview
- Live JSON preview updates reactively as form fields change

## Gotchas
- **Download filename collision:** Chrome does NOT overwrite `PROJ-2026.json` on a second export — it saves `PROJ-2026 (1).json`. When exporting twice, read BOTH filenames from `~/Downloads/`; a naive `cp PROJ-2026.json` twice will copy the same (first) file and give a false "keys identical" failure.
- Quick diff helper: `node -e '...'` requiring both files and comparing `request_meta` fields is faster/more reliable than eyeballing.

## Devin Secrets Needed
None — no authentication required for the Composer page.

## Tips
- The Composer page is a client-side React form — no API calls needed
- Block types use a discriminated union: heading/rich_text have `content` field, list has `items` array
- The JSON preview pane is scrollable — scroll to verify specific sections
- Downloaded files go to `~/Downloads/` directory
