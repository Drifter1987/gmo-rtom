# Interpreting a profile

The collector gives `raw-<handle>.json`: one item per reel, product or title.
These rules turn it into the profile entry in `profiles.js` — its facts, steps,
checks, findings, claims, library rows, calendar and scripts.

Nothing here is measured beyond the item itself. Counts are counted from the
items; weights and roles are judgement, and the page says so.

## 1. The item shape

| Platform | Item fields |
|---|---|
| Instagram / TikTok / Facebook | date, code, views, caption |
| Shopify / Alibaba / dropshipping | date, handle, title, price, compareAt, variants, images, body, tags, type, available |
| Gumroad / e-books | slug, title, rating, reviews, price, priceText |

## 2. Count the facts before writing a word

- Item count, date range, and the median of the value (views or price) — use the median, not the mean.
- The share that carries each signal: a compare-at price, more than one variant, a description of 200 characters or more, tags, a keyword CTA, a money claim.
- Every number that appears in a step, a finding or a claim must come from this count. If it cannot, it is a judgement and is labelled as one.

## 3. Checks — nine per profile

- Each check is one thing an item either has or has not, read from its own data.
- The weight is the same scale as the creator's: 0.45 to 0.9, high when the thing is the lead engine, low when it is a detail.
- A reel's or product's score is the sum of the weights it earns, divided by 9. The page computes it from the bits in the library rows.
- Counts in the checks table are counted from the rows — never typed in.

## 4. Roles — one per item

- Choose the role from the first signal that fits, in a fixed order, and write that order in the Method tab.
- The role mix (count, median, average) is counted from the rows.
- Creator profiles keep the eight roles; store profiles use their own (Shopify: on sale, over $100, core; e-books: free, under $5, $5 to $10, over $10). Website builders use entry build, core build and high-ticket build; AI ad studios use product ad, UGC-style ad, AI avatar ad and static ad.

## 5. Library rows

`date|code|value|role|bits|keyword|money`

- `bits` is the nine check hits as a base-36 number.
- `keyword` is the one word the caption asks for (creator) or the type of the product.
- `money` is the caption's dollar figure (creator) or the on-sale line — “was $125, now $62”.
- Every row links its source: Instagram reel, Shopify product, Gumroad title.

## 6. Claims and the price bands

- A claim quotes the page: the amount, the words, and the link. Nothing is an audited figure.
- The split block is either the fixed four streams of a stated month or the price bands of the shelf, counted from the rows.

## 7. Costs

- Setup cost once (charged in the month chosen), monthly fees, and a percent (and fixed cents) of each sale — read from the platform's published fees and dated in the Method tab.
- The user's own costs belong in My profile, never inside a followed profile.

## 8. What to say about a platform

- Full captions: Instagram. Partial: TikTok, Facebook. Prices and variants: Shopify. Rating and reviews: Gumroad. Sales figures: not public on any of them — say so.
