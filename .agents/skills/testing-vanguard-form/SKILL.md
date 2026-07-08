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

## Live endpoint testing (deployed Cloudflare Pages preview)
The webhook is live at `https://helix.fynygryfgroup.com/webhook/vanguard-lead` (HTTPS via
Cloudflare Tunnel). To test the real submission, use the PR's **per-deployment** preview URL
(e.g. `https://<hash>.rtfct-website.pages.dev/vanguard`) — the branch alias
(`devin-<n>-<branch>.rtfct-website.pages.dev`) can lag behind the newest build/edge cache, so
grab the fresh `https://<hash>.rtfct-website.pages.dev` URL from the Cloudflare Pages bot
comment on the PR and confirm the served CSP/bundle before testing.
- Capture the outgoing request by wrapping `window.fetch` in the console BEFORE submitting
  (store url/method/headers/body + resolved status on `window.__capture`). The Network tab
  also works, but wrapping fetch reliably captures the body + final status.
- Verify the POST returns **HTTP 200** and the payload uses camelCase keys.

## CRITICAL gotcha: CSP `connect-src` must allow the webhook origin
The site sets a strict CSP in `next.config.js` (`headers()`), including `connect-src`.
If the webhook origin is NOT in `connect-src`, the browser HARD-BLOCKS the fetch and the
form shows the network-failure fallback ("Transmission failed…") with `TypeError: Failed to
fetch` in the console — even though the payload is perfect and `curl` gets 200.
- This is NOT CORS and NOT mixed-content. Distinguish it: a `fetch(url, {mode:"no-cors"})`
  or even a plain GET to the webhook origin will ALSO throw (CORS/mixed-content would not
  behave this way), while top-level navigation to the origin and `curl` both work (neither
  is subject to `connect-src`).
- Confirm by curling the deployed page and grepping the `content-security-policy` header for
  `connect-src`; it must list the exact webhook origin (e.g. `https://helix.fynygryfgroup.com`).
- Fix: add the origin to `connect-src` in `next.config.js`. It must match whatever
  `NEXT_PUBLIC_N8N_WEBHOOK_URL` resolves to at build time; if that env var changes to another
  instance, `connect-src` must be updated too or the browser will block the submit again.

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
