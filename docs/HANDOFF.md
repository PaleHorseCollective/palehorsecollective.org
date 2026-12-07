# Handoff log

Shared between Claude and Grokbot. Rules are in [AGENTS.md](../AGENTS.md).

## Open work

Keep this list current. Remove a line when its PR is merged or closed.

| What | Who | PR | Status |
|---|---|---|---|
| SEO pass: search titles, sitemap, robots.txt, share tags | Grokbot, then Claude | #10 | Reviewed by Claude. Waiting on Justin's go |
| Symbols book research brief (docs only) | Claude | #8 | Waiting on Justin's go |
| 13px labels to 14px, faded text | Not started | | Archive reading type was done in #7. Check what's left |

## Log

Newest at the top. One entry per piece of work: date, who, what changed, what's left.

### 2026-12-06 · Claude
- New About copy from Justin, added to PR #11: "You've seen these symbols your whole life. You just weren't looking. / Once you notice one, you start noticing all of them. / We find them, look into where they came from, and redraw them for the street." Heading stays "In plain sight". The earlier lede (eye, tower, owl) and the "Look closer" link are gone. Description and share tags use the first line.
- Home page "about" section now matches: label "About", heading "In plain sight", the first two lines of the new copy, link "About". Home description and share tags: "Symbols you've seen your whole life, redrawn for the street."
- Same line replaces the old "Symbols that hold the eye" tagline in the home hero (`products.json` heroLine), the footer on every page (`assets/js/site.js`) and the shop page description. Prices untouched.

### 2026-12-01 · Claude
- Made two test TikTok reels in code (9:16, ~22s, old-film grit): The Capstone and The Owl. Format: Justin's artwork as the hook, a line-drawn explainer where each stroke plays a note, record facts (Capstone: Thomson 1782, dollar 1935. Owl: Athens c. 500 BC, Hegel 1820, Bohemian Club emblem "an owl perched on an empty skull" per an 1879 San Francisco directory, Greek €1 coin 2002), then the artwork or tee to finish. Left out the "tiny owl on the dollar bill" (not on the record). Justin sends artwork as PNGs from Photoshop.
- New `docs/DIRECTION.md` replaces all old instructions and the doctrine. AGENTS.md now points to it. Read it before any work.
- Rewrote The Unfinished Pyramid story to the new standard: who made it, what the makers said (Thomson 1782), what people read into it (Masonic, Hall, Cooper) labelled as readings, where it is now. Old SYM codes, Cooper/Maxwell "lineage" and the inversion section removed. The other four stories are next, same format.
- Rewrote the About page so it isn't about the brand. Label "About", heading "In plain sight", then the symbols do the talking: what they are, that each was drawn and placed on purpose, and that here they're redrawn with their source. Shipping and returns unchanged. Description tags updated to match.
- Justin's direction: the old doctrine is retired for good. Don't use the Desktop "Pale Horse Collective" folder or the old project docs as a reference. The repo and the live site are the source of truth.
- Justin's call: keep the archive and its stories, drop the doctrine voice. Stories get rewritten facts-first. The 16 "coming" titles still need a look (several are political, and "The Rothschild Map" is an antisemitic trope).

### 2026-11-30 · Grokbot, logged by Claude
- PR #10, SEO pass. Every public page now has a title, description, canonical link and share tags (Open Graph and X). `robots.txt` allows everything and points at `sitemap.xml`. `/thanks` is `noindex` and left out of the sitemap.
- `sitemap.xml` is written by hand. After adding a product or archive story, run `node scripts/sitemap.js` and commit the result. It is not part of the Netlify build. Hidden products are left out.
- `/products/<slug>` still rewrites to `product.html`. A new edge function, `netlify/edge-functions/product-meta.js`, fills in that tee's title, description and share tags from `products.json`, so share previews show the right tee. Checkout and the webhook are untouched.
- `/archive` is now the main address for the archive (no more redirect to `/archive.html`, which still works).
- Old keyword tags with the retired "decoded" wording were removed from the archive pages.

### 2026-11-30 · Claude
- Reviewed PR #10. Preview checked: product pages get the right tags from the edge function, product, home and archive render on mobile with no errors, sitemap and robots load, and the sitemap script reproduces the committed sitemap.
- Added `assets/brand/share-card.png` (1200x630, horse mark on void black) and switched every share tag that used the horse mark SVG to it. Social sites don't show SVG previews. Use this PNG for any page without its own photo.

### 2026-11-30 · Claude
- Brought the open-work table up to date. #7 and #9 are merged, so the "Not merged" notes in the Grokbot entries below are now done.
- PR #8 only adds `docs/BOOK-SYMBOLS-001.md`. It doesn't touch this file, so it can't clash with other handoff updates.

### 2026-11-30 · Grokbot
- Archive stories and the archive index now use the same reading type as About: 20px IM Fell, 1.65 line height, bone on black, about 68 characters a line. Mono labels are 14px and solid.
- Not merged.

### 2026-11-30 · Grokbot
- The contact heading is gone. The email sits only in the returns line, on About and on the product page, as a mailto link. Checkout error no longer points at an address.
- Not merged.

### 2026-11-30 · Grokbot
- Removed doctrine.html. `/doctrine` and `/doctrine.html` redirect to `/about`. Nav and footer links to it are gone.
- The owl story no longer links to the Signal Tower Tee. That tee's record stays the signal tower story.
- About and the home section now stay on the symbols, the hold they have, and streetwear. No team, no place, almost no "we".
- Not merged.

### 2026-11-29 · Grokbot
- Archive index no longer shows file badges or a hardcoded entry count. The count comes from the 21 stories in archive.json. The top strip lists the live tees and prices from products.json.
- Customer-facing pages: dropped the transmission signup line on the home page, the slogan in archive footers, and the old file references in story headers. About and doctrine were not rewritten.
- Not merged.

### 2026-11-29 · Grokbot
- Archive story pages no longer use the retired file, edition, court, or archivist wording. Each page now ends with a shop strip: product name and price from products.json (AU$59), printed to order via Printful, and a Buy now link to that product.
- Removed the unused Fund styles from doctrine.html. Doctrine wording is unchanged.
- Left alone: archive.json still has FILE 001 and FILE 002, and the archive index still shows them. doctrine.html still says OUTER COURT ACCESS in the mobile menu, and "outer court" in the Sutton paragraph.
- PR #4 is already merged. The open-work row for it was stale, so it is off this list.
- Not merged. Justin checks the preview first.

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
