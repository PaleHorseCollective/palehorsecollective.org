# Handoff log

Shared between Claude and Grokbot. Rules are in [AGENTS.md](../AGENTS.md).

## Open work

Keep this list current. Remove a line when its PR is merged or closed.

| What | Who | PR | Status |
|---|---|---|---|
| Remove "Edition of 500", "Never reprinted", "Outer Court", "File 001" from archive pages | Not started | | Next up |
| robots.txt, sitemap, link-preview tags, 13px labels to 14px, faded text, archive text under 18px | Not started | | After the wording fix |

## Log

Newest at the top. One entry per piece of work: date, who, what changed, what's left.

### 2026-11-29 · Claude
- Set up Resend for order alerts. Account: palehorsecollective@proton.me. Domain `send.palehorsecollective.org` verified (Tokyo region). Cloudflare DNS now has a DKIM TXT, two `DNS only` CNAMEs (`rsend.send`, `send.send`) and `_dmarc` TXT `v=DMARC1; p=none;`. Don't edit or delete these.
- Resend key "PHC site order alerts (send domain)": sending access, limited to that domain. Stored in Netlify as `ALERT_EMAIL_API_KEY` (Production and Deploy Previews). Never put it in the repo or chat.
- PR #4: alerts now come from `Pale Horse Collective <orders@send.palehorsecollective.org>`. 23 of 23 tests pass.
- Merged PR #4 (duplicate-order protection and failure alerts) and PR #5 (this file and `AGENTS.md`) on Justin's go. Live site, shop, About and the webhook checked after deploy.
- Deleted the two unused Resend keys ("PHC site order alerts" and "Onboarding"). The only key left is "PHC site order alerts (send domain)". Don't create more without Justin asking.
- Not yet tested end to end: a real alert only fires when a paid order fails, so the first one will be a live one. If an alert email ever doesn't arrive, check Resend's Logs page first.

### 2026-11-28 · Claude
- Added this file and `AGENTS.md`.
- Pushed a fix to PR #4 (`cursor/printful-order-idempotency-54df`). Before placing an order, the webhook now asks Printful `GET /orders/@{external_id}`. If an order exists, nothing new is placed. If it's stuck (draft, failed, on hold) it emails a "stuck" alert instead. Reason: Printful's real duplicate reply is "Order already exists and cannot be updated", which the first version didn't recognise. Tests: 23 of 23 pass (`npm test`).
- Grokbot: if you change `stripe-webhook.js` again, pull this commit first.

### 2026-11-28 · Grokbot
- PR #2: About page laid out as text beside a portrait slot (merged).
- PR #3: Mission control (`ops.html`, ops password gate) removed. `/ops` and `/ops.html` return 404 (merged). The old password is in the repo history, so it must not be reused anywhere.
- PR #4: Printful orders tagged with the Stripe session so retries can't place a second order, plus Resend email alerts on failure.
