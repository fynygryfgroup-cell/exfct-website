---
name: testing-vanguard-form
description: Test the native Vanguard application form on /vanguard end-to-end (validation, webhook payload, success/error UX, fallback link). Use when verifying the Vanguard lead form or its n8n webhook submission.
---

# Testing the Vanguard Application Form

The `/vanguard` page (`app/(marketing)/vanguard/page.tsx`, a `"use client"` component)
has a native form that POSTs JSON to an n8n webhook and shows a success panel. It
preserves a Nextcloud fallback link.

## Local setup (webhook is mocked)
The real webhook `https://helix.fynygryfgroup.com/webhook/vanguard-lead` may not exist
yet (no DNS / no n8n in the sovereign infra as of this writing). To test the client
behavior and payload, point the form at a local mock:

1. Mock server (captures the POST body to a file), e.g. a small Node HTTP server on
   port 5999 handling `OPTIONS` (CORS preflight, `Access-Control-Allow-Origin: *`) and
   `POST /webhook/vanguard-lead` → write body to a JSON file, return `{ "ok": true }`.
2. Start dev with the env override (the URL is `${NEXT_PUBLIC_N8N_WEBHOOK_URL}/vanguard-lead`):
   `NEXT_PUBLIC_N8N_WEBHOOK_URL=http://localhost:5999/webhook npm run dev`
   Next.js inlines `NEXT_PUBLIC_*` at build/serve time, so set it before starting dev.
3. Navigate to `http://localhost:3000/vanguard`, scroll to the "APPLICATION" section.

## What to verify (adversarial)
- **Empty submit blocked**: submit with empty fields → native "Please fill out this field."
  and NO POST reaches the mock. (Form has NO `noValidate`; also has explicit JS checks.)
- **Happy path**: fill all fields, ≥1 framework, all 3 selects → success panel reads exactly
  `APPLICATION RECEIVED. THE SOVEREIGN EVALUATION BEGINS.` Verify the captured JSON has
  `source: "rtfct-website-vanguard"`, an ISO8601 `timestamp`, and `form_data` with every
  field incl. `frameworks` as an array.
- **Stale-error fix**: fill everything EXCEPT frameworks → submit → error
  "Select at least one regulatory framework." Then check a framework → the error must
  CLEAR, not flip to "Transmission failed…". (Error is held in `errorMsg` state, cleared
  by `clearError()` on any field change.)
- **Fallback link**: `href="https://cloud.rtfct.net/apps/forms/s/R8r7mc2rNiDTz3gwXPpAGodW"`,
  target=_blank.

## Gotchas
- The computer-use `type` action sometimes drops the leading character or the `@` in
  emails. After typing text fields, verify the DOM `text="..."` value; if wrong,
  `triple_click` the field and retype. Do this BEFORE submitting or the email regex
  (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) will reject a mangled address and derail the happy path.
- To reach the JS framework validation, ALL other required fields (4 text + valid email +
  3 selects) must be valid first — otherwise native/earlier validation fires instead.
- Native `<select>` dropdowns: click to open, then click the option row.

## Devin Secrets Needed
None for local mock testing (no auth). Testing the live endpoint would require the n8n
backend on helix to actually exist.
