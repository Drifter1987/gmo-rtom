# The pipeline — adding a profile

Three steps: collect, interpret, commit. Nothing leaves the browser.

## 1. Collect

1. Open the profile's page in the in-app browser (phone).
2. Instagram: go to `/reels/` and scroll to the end so every reel loads.
   Shopify: open the store home. Gumroad: open the creator page.
3. Run `pipeline/collect.js` in the browser and keep what it returns as
   `pipeline/raw-<handle>.json`.

## 2. Interpret

Follow `pipeline/interpret.md`: count the facts, write the nine checks and their
weights, choose the roles, build the library rows, write the claims and the
costs, and fill the Method text with what was collected and when.

Add the entry to `window.PROFILES` in `profiles.js` under the category's id
from `window.CATEGORIES` (instagram, facebook, tiktok, shopify, alibaba,
dropshipping, ebooks, websites, aiads).

## 3. Commit

Commit `profiles.js` (and the raw file, if you keep it) to `gmo-rtom`. GitHub
Pages redeploys on every push to `main`; the profile then appears in its
category in the bar.

## What was checked

- Allbirds — the product feed at allbirds.com, 327 products, checked 22 Dec 2026.
- Eagle Putts — the Gumroad page at eagleputts.gumroad.com, 32 titles from a
  shelf of 119, checked 22 Dec 2026.
- Wolfofbey — the public reels tab of instagram.com/wolfofbey, 341 reels from
  7 Jun to 22 Dec 2026 (the 100 newest are in the library), plus the Forbes
  Middle East 30 Under 30 2024 profile, the Wolfofbey and Engine sites, and a
  2025 third-party review. The Engine price is not published; the review
  reports $3,000.
- Dentiflow — the public reels tab of instagram.com/dentiflow, all 78 reels from
  10 Sep 2017 to 22 Dec 2026, plus dentiflow.com (Our Story, Plans, Features),
  the Tomorrow Services case study (2015–present, Dubai HQ), Crunchbase
  (founders, Speed Accelerator pre-seed) and Capterra / Software Advice
  (4.5/5 from 4 reviews each), checked 22 Dec 2026.
- Fees for the cost templates, checked 22 Dec 2026: Shopify Basic $39/mo or
  $29/mo annual, online card rate 2.9% + 30¢, 2% third-party gateway;
  Amazon KDP 70% royalty at $2.99–$12.99 and 35% outside that band;
  Alibaba Gold Supplier about $2,000–$8,300 a year.
