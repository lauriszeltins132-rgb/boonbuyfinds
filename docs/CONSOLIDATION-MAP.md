# BoonBuyFinds consolidation map (draft for owner approval)

Drafted 2026-12-21. Nothing here has shipped. Search Console figures are clicks / impressions / average position for 2026-09-23 to 2026-12-21 (property `sc-domain:boonbuyfinds.net`); "–" means no impressions at all.

## Summary

- Live sitemap: 2,446 URLs (313 hub pages + 2,133 `/find` product pages). All 313 hub pages return 200 today.
- **308 redirect:** 208 hub pages into 42 kept pages. Together they earned 57 clicks in 90 days; the redirects carry those to the kept page.
- **Keep:** 105 hub pages (list at the end).
- **Noindex:** about 1,589 `/find` pages that have no QC link and no Search Console impressions (of 2,133: 507 have a QC link, 37 more have impressions without one). They stay live and linked; only the index and sitemap change.
- Sitemap after: about 648 URLs, down from 2,446.
- **Unchanged:** `/`, `/boonbuy-coupons`, `/boonbuy-invite-code`, `/boonbuy-telegram` (frozen money pages) keep their URL and content. Two clusters *add* redirects into them; see decisions 1–2.

## Decisions for you

1. **`/telegram` → `/boonbuy-telegram`.** `/telegram` earned 40 clicks (251 impressions, position 3.3). Merging gives one strong Telegram page, which is the LitBuy lesson, but expect a short dip. Alternative: keep both.
2. **Other-agent pages → BoonBuy pages.** 20 pages for Kakobuy, Oopbuy, Mulebuy, Hipobuy, ACBuy and LitBuy on a BoonBuy site are the "look-alike pages for other agents" pattern. Biggest: `/telegram-kakobuy` (6 clicks, 135 impressions), `/oopbuy-coupons` (3 clicks). Redirecting them to the BoonBuy equivalent drops those agent keywords.
3. **Keep two comparisons:** `/boonbuy-vs-litbuy` (37 impressions, position 4.5) and `/boonbuy-vs-oopbuy` (18, 4.3) have real demand. The other six comparisons merge into `/boonbuy-vs-other-agents`.
4. **`/best-finds` → `/boonbuy-finds`.** `/best-finds` has 50 impressions at position 5.3, `/boonbuy-finds` 7 at 20.4. Merging puts everything behind the "boonbuy finds" keyword. Alternative: keep `/best-finds` as the main list and redirect into it instead.
5. **`/daily-drop` → `/latest-finds`.** "Daily" implies a date that refreshes itself, which the handover rules out. Keep it only if the drop is actually picked by hand each day.
6. **Price buckets.** 23 budget and under-$X pages collapse into one `/best-budget-finds` (it can keep a price filter on the page). The best of them, `/best-boonbuy-under-100`, has 16 impressions.
7. **`/how-to-avoid-customs` → `/how-to-declare-parcels`.** Advice on avoiding customs is a legal and partnership risk; declaring correctly is the safe page.

## Redirect map

### Brand: nike → `/brands/nike` (kept: 2 / 19 / 4.9)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/top-nike-finds` | – |
| `/best-nike-finds` | – |
| `/guides/best-nike-finds` | – |
| `/collections/best-nike-finds` | 0 / 10 / 15 |
| `/nike-spreadsheet` | – |
| `/nike-vs-adidas-finds` | – |

### Brand: jordan → `/brands/jordan` (kept: 0 / 5 / 8.8)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-jordan-finds` | – |
| `/best-jordan-finds-2026` | – |
| `/guides/best-jordan-finds` | 0 / 2 / 36 |
| `/collections/best-jordan-finds` | 0 / 9 / 18 |
| `/jordan-spreadsheet` | – |

### Brand: stussy → `/brands/stussy` (kept: 0 / 14 / 41.1)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-stussy-finds` | – |
| `/collections/best-stussy-finds` | 0 / 19 / 11.7 |

### Brand: gucci → `/brands/gucci` (kept: 0 / 2 / 58)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/top-gucci-finds` | 0 / 5 / 9.2 |
| `/guides/best-gucci-finds` | – |

### Brand: louis-vuitton → `/brands/louis-vuitton` (kept: 4 / 17 / 5.2)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/top-louis-vuitton-finds` | – |
| `/guides/best-louis-vuitton-finds` | – |

### Brand: moncler → `/brands/moncler` (kept: 2 / 24 / 27.5)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/collections/best-moncler-finds` | 1 / 8 / 28.5 |
| `/guides/best-moncler-finds` | – |

### Brand: corteiz → `/brands/corteiz` (kept: 0 / 173 / 14)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/collections/best-corteiz-finds` | – |

### Brand: adidas → `/brands/adidas` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-adidas-finds` | – |

### Brand: asics → `/brands/asics` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-asics-finds` | 0 / 7 / 27.6 |

### Brand: chrome-hearts → `/brands/chrome-hearts` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-chrome-hearts-finds` | – |

### Brand: new-balance → `/brands/new-balance` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-new-balance-finds` | – |

### Brand: prada → `/brands/prada` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-prada-finds` | – |

### Brand: ralph-lauren → `/brands/ralph-lauren` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-ralph-lauren-finds` | – |

### Brand: supreme → `/brands/supreme` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-supreme-finds` | – |

### Category: shoes → `/categories/shoes` (kept: 0 / 7 / 7.1)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-sneakers` | – |
| `/sneaker-finds` | – |
| `/best-shoes` | – |
| `/shoe-spreadsheet` | – |
| `/collections/best-sneakers` | 0 / 2 / 5.5 |
| `/boonbuy-sneakers` | – |
| `/top-rep-sneakers` | 0 / 6 / 6.8 |
| `/best-rep-sneakers` | – |
| `/guides/best-rep-sneakers` | 0 / 14 / 12.6 |
| `/best-boonbuy-sneakers-2026` | 0 / 3 / 22.7 |

### Category: hoodies & pants → `/categories/hoodies-and-pants` (kept: 0 / 1 / 65)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/categories/hoodies` | – |
| `/categories/pants` | – |
| `/best-hoodies` | 0 / 2 / 9 |
| `/hoodie-finds` | – |
| `/best-boonbuy-hoodies` | – |
| `/collections/best-hoodies` | – |
| `/guides/best-hoodie-finds` | – |
| `/best-pants` | – |
| `/guides/best-pants-finds` | – |

### Category: coats & jackets → `/categories/coats-and-jackets` (kept: 0 / 2 / 8)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/categories/jackets` | – |
| `/best-jackets` | 0 / 3 / 14.7 |
| `/jacket-finds` | 0 / 3 / 10.7 |
| `/boonbuy-jackets` | – |
| `/best-boonbuy-jackets-2026` | 0 / 3 / 33.7 |
| `/collections/best-jackets` | 0 / 1 / 56 |
| `/guides/best-jacket-finds` | – |

### Category: t-shirts & shorts → `/categories/tshirts-and-shorts` (kept: 0 / 7 / 7.9)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/categories/tshirts` | – |
| `/best-t-shirts` | – |
| `/best-shorts` | – |
| `/guides/best-tshirt-finds` | – |
| `/best-jerseys` | 0 / 1 / 14 |

### Category: bags → `/categories/bags` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-bags` | 0 / 1 / 9 |
| `/bag-finds` | 0 / 2 / 16 |
| `/best-boonbuy-bags-2026` | 0 / 2 / 8 |
| `/collections/best-bags` | 1 / 7 / 17 |
| `/guides/best-bag-finds` | – |
| `/top-designer-bags` | – |
| `/best-bag-brands-on-boonbuy` | 0 / 1 / 95 |

### Category: accessories → `/categories/accessories` (kept: 0 / 1 / 1)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-accessories` | 0 / 6 / 7.8 |
| `/best-boonbuy-accessories-2026` | 0 / 5 / 21 |
| `/collections/best-accessories` | – |
| `/guides/best-accessory-finds` | – |
| `/best-watches` | – |

### Category: electronics → `/categories/electronics` (kept: 0 / 7 / 9.1)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-boonbuy-tech` | – |

### Streetwear → `/streetwear-finds` (kept: 0 / 3 / 12.7)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/top-streetwear-finds` | 0 / 2 / 17.5 |
| `/guides/best-streetwear-finds` | – |
| `/streetwear-spreadsheet` | – |
| `/clothing-finds` | – |
| `/clothing-spreadsheet` | – |

### Seasonal: summer → `/summer-finds` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-summer-finds` | – |

### Seasonal: winter → `/winter-finds` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/best-winter-finds` | – |

### Budget (one page, not price buckets) → `/best-budget-finds` (kept: 0 / 9 / 6.9)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/top-budget-finds` | 0 / 4 / 18 |
| `/collections/best-budget-finds` | – |
| `/guides/best-budget-finds` | – |
| `/budget-spreadsheet` | – |
| `/best-value-finds` | – |
| `/best-under-20` | 0 / 1 / 49 |
| `/best-under-30` | 0 / 4 / 16.8 |
| `/best-under-50` | 0 / 1 / 57 |
| `/best-under-100` | – |
| `/best-boonbuy-under-20` | – |
| `/best-boonbuy-under-100` | 0 / 16 / 11.2 |
| `/best-boonbuy-finds-under-50` | – |
| `/top-products-under-20` | – |
| `/top-products-under-50` | – |
| `/top-products-under-100` | – |
| `/collections/best-under-20` | – |
| `/collections/best-under-30` | – |
| `/collections/best-under-50` | 0 / 2 / 52.5 |
| `/collections/best-under-100` | – |
| `/guides/best-finds-under-30` | – |
| `/guides/best-finds-under-50` | – |
| `/best-budget-sneakers-under-50` | – |
| `/guides/best-sneakers-under-50` | 0 / 11 / 20.7 |

### BoonBuy finds (main list) → `/boonbuy-finds` (kept: 1 / 7 / 20.4)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/collections` | 0 / 2 / 4.5 |
| `/best-finds` | 0 / 50 / 5.3 |
| `/best-boonbuy-finds-2026` | 0 / 3 / 38 |
| `/collections/best-boonbuy-finds-2026` | – |
| `/best-rep-finds` | – |
| `/rep-finds` | – |
| `/boonbuy-products` | – |
| `/editors-picks` | – |
| `/hidden-gems` | – |
| `/best-finds-by-category` | – |
| `/best-seller-comparison` | – |
| `/guides/best-back-to-school-finds` | – |
| `/guides/best-gym-finds` | – |

### Latest (real dates only) → `/latest-finds` (kept: 0 / 3 / 10.3)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/recently-added` | – |
| `/daily-drop` | – |
| `/deals` | – |
| `/best-finds-this-week` | 0 / 4 / 5.2 |
| `/best-finds-this-month` | 0 / 3 / 27 |
| `/top-boonbuy-finds-this-month` | 0 / 3 / 48 |

### Trending → `/trending` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/trending-finds` | – |
| `/trending-boonbuy-finds` | – |
| `/trending-this-week` | – |
| `/trending-today` | – |
| `/collections/trending-this-week` | – |
| `/most-popular-finds-now` | 0 / 1 / 10 |
| `/most-viewed-finds` | – |
| `/most-saved-finds` | – |
| `/collections/most-saved-finds` | 0 / 1 / 3 |

### QC → `/boonbuy-qc` (kept: 0 / 12 / 7.5)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-qc-approved-finds` | 0 / 3 / 39.7 |
| `/collections/best-qc-approved-finds` | – |
| `/best-qc-items` | – |
| `/top-qc-finds` | – |
| `/collections/top-qc-finds` | – |

### QC photo guide → `/guides/what-are-qc-photos` (kept: 0 / 115 / 30.3)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/how-to-check-qc-photos` | 0 / 74 / 25.5 |
| `/guides/qc-checklist-for-bags` | 0 / 1 / 94 |
| `/guides/qc-checklist-for-clothing` | – |
| `/guides/qc-checklist-for-shoes` | – |

### Spreadsheet → `/boonbuy-spreadsheet` (kept: 7 / 100 / 12)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-spreadsheet` | 0 / 1 / 10 |
| `/china-spreadsheet` | – |
| `/designer-spreadsheet` | – |
| `/luxury-spreadsheet` | – |
| `/collections/boonbuy-spreadsheet-alternative` | – |

### Telegram → `/boonbuy-telegram` (kept: 137 / 318 / 1.8)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/telegram` | 40 / 251 / 3.3 |
| `/rn-finds` | 2 / 30 / 7.2 |
| `/agent-finds-telegram` | 0 / 1 / 8 |
| `/fashion-finds-telegram` | 1 / 35 / 6.9 |
| `/qc-finds-telegram` | 1 / 2 / 6.5 |
| `/sneaker-finds-telegram` | – |
| `/spreadsheet-telegram` | – |
| `/telegram-hipobuy` | – |
| `/telegram-kakobuy` | 6 / 135 / 6.5 |
| `/telegram-mulebuy` | – |
| `/telegram-oopbuy` | – |
| `/acbuy-telegram` | – |

### Coupons (other agents + shipping coupon) → `/boonbuy-coupons` (kept: 280 / 803 / 3)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/hipobuy-coupons` | 0 / 2 / 14 |
| `/kakobuy-coupons` | – |
| `/mulebuy-coupons` | – |
| `/oopbuy-coupons` | 3 / 13 / 5.2 |
| `/boonbuy-shipping-coupon` | 1 / 56 / 6.1 |

### Other agents: finds & spreadsheets → `/boonbuy-finds` (kept: 1 / 7 / 20.4)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/acbuy-finds` | – |
| `/hipobuy-finds` | – |
| `/kakobuy-finds` | 0 / 17 / 41 |
| `/litbuy-finds` | 0 / 2 / 5 |
| `/mulebuy-finds` | – |
| `/oopbuy-finds` | – |
| `/acbuy-spreadsheet` | – |
| `/kakobuy-spreadsheet` | – |
| `/litbuy-spreadsheet` | – |
| `/mulebuy-spreadsheet` | – |
| `/oopbuy-spreadsheet` | – |

### Agent comparisons → `/boonbuy-vs-other-agents` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/boonbuy-vs-allchinabuy` | 0 / 3 / 14.7 |
| `/guides/boonbuy-vs-allchinabuy` | 0 / 10 / 18.3 |
| `/boonbuy-vs-cnfans` | – |
| `/boonbuy-vs-hoobuy` | – |
| `/boonbuy-vs-kakobuy` | – |
| `/boonbuy-vs-mulebuy` | – |
| `/guides/boonbuy-vs-pandabuy-alternatives` | 0 / 3 / 17.3 |
| `/guides/boonbuy-vs-sugargoo` | – |

### Best shopping agent → `/best-shopping-agent` (kept: 0 / 2 / 21.5)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/best-agent-for-reps` | – |
| `/best-agent-for-taobao` | – |
| `/best-chinese-shopping-agent` | – |

### How to use BoonBuy → `/how-to-use-boonbuy` (kept: 1 / 10 / 3.7)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/how-to-buy` | 0 / 45 / 8.2 |
| `/guides/how-to-order-from-boonbuy` | 0 / 4 / 5 |
| `/guides/how-boonbuy-works` | 1 / 23 / 6.6 |
| `/guides/beginner-guide-to-boonbuy` | 0 / 45 / 6.7 |
| `/new-user-guide` | – |
| `/boonbuy-guide` | – |
| `/how-to-use-agents` | – |
| `/guides/how-to-use-boonbuy-agent-links` | 0 / 9 / 7.3 |
| `/guides/how-to-build-your-first-haul` | – |
| `/how-to-find-best-reps` | 0 / 2 / 55.5 |
| `/guides/how-to-find-good-reps` | – |

### What is BoonBuy → `/boonbuy` (kept: 1 / 101 / 7.1)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/guides/boonbuy-shopping-agent` | 0 / 1 / 4 |
| `/guides/what-is-a-shopping-agent` | 0 / 1 / 5 |
| `/guides/why-use-a-shopping-agent` | – |

### About this site → `/about` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/what-is-boonbuy-finds` | – |

### Weidian → `/how-to-buy-from-weidian` (kept: 0 / 52 / 18.4)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/boonbuy-weidian` | – |
| `/guides/boonbuy-weidian-finds` | – |
| `/best-weidian-finds` | – |

### Taobao → `/how-to-buy-from-taobao` (kept: –)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/boonbuy-taobao` | – |
| `/guides/boonbuy-taobao-finds` | – |

### Shipping → `/boonbuy-shipping` (kept: 2 / 267 / 6.8)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/how-shipping-works` | – |
| `/guides/how-shipping-works-with-agents` | 0 / 14 / 4.5 |
| `/how-to-save-on-shipping` | – |
| `/guides/how-to-save-money-on-shipping` | – |
| `/guides/what-to-check-before-shipping-your-haul` | – |

### Customs → `/how-to-declare-parcels` (kept: 0 / 3 / 1)

| Redirects (308) | Clicks / impr. / position |
|---|---|
| `/how-to-avoid-customs` | – |

## Kept hub pages

| Page | Clicks / impr. / position |
|---|---|
| `/` | 13 / 731 / 8.4 |
| `/about` | – |
| `/advertise` | – |
| `/ai` | 0 / 14 / 7.4 |
| `/best-budget-finds` | 0 / 9 / 6.9 |
| `/best-shopping-agent` | 0 / 2 / 21.5 |
| `/boonbuy` | 1 / 101 / 7.1 |
| `/boonbuy-coupons` | 280 / 803 / 3 |
| `/boonbuy-finds` | 1 / 7 / 20.4 |
| `/boonbuy-invite-code` | – |
| `/boonbuy-link-converter` | – |
| `/boonbuy-payment` | – |
| `/boonbuy-qc` | 0 / 12 / 7.5 |
| `/boonbuy-questions` | 1 / 58 / 7.6 |
| `/boonbuy-returns` | 0 / 2 / 3 |
| `/boonbuy-review` | 1 / 473 / 6.7 |
| `/boonbuy-shipping` | 2 / 267 / 6.8 |
| `/boonbuy-spreadsheet` | 7 / 100 / 12 |
| `/boonbuy-stats` | – |
| `/boonbuy-telegram` | 137 / 318 / 1.8 |
| `/boonbuy-vs-litbuy` | 1 / 37 / 4.5 |
| `/boonbuy-vs-oopbuy` | 1 / 18 / 4.3 |
| `/boonbuy-vs-other-agents` | – |
| `/boonbuy-warehouse` | 0 / 11 / 7.2 |
| `/brands` | 0 / 23 / 6.6 |
| `/brands/adidas` | – |
| `/brands/alexander-mcqueen` | – |
| `/brands/ami` | – |
| `/brands/amiri` | – |
| `/brands/arcteryx` | – |
| `/brands/asics` | – |
| `/brands/balenciaga` | – |
| `/brands/bape` | – |
| `/brands/burberry` | – |
| `/brands/canada-goose` | – |
| `/brands/carhartt` | – |
| `/brands/chanel` | – |
| `/brands/chrome-hearts` | – |
| `/brands/converse` | – |
| `/brands/corteiz` | 0 / 173 / 14 |
| `/brands/dior` | – |
| `/brands/essentials` | – |
| `/brands/fendi` | – |
| `/brands/gallery-dept` | – |
| `/brands/givenchy` | – |
| `/brands/golden-goose` | – |
| `/brands/goyard` | – |
| `/brands/gucci` | 0 / 2 / 58 |
| `/brands/hermes` | – |
| `/brands/jordan` | 0 / 5 / 8.8 |
| `/brands/lacoste` | – |
| `/brands/loewe` | – |
| `/brands/loro-piana` | – |
| `/brands/louis-vuitton` | 4 / 17 / 5.2 |
| `/brands/lululemon` | – |
| `/brands/maison-margiela` | – |
| `/brands/mertra` | – |
| `/brands/moncler` | 2 / 24 / 27.5 |
| `/brands/new-balance` | – |
| `/brands/nike` | 2 / 19 / 4.9 |
| `/brands/off-white` | – |
| `/brands/palm-angels` | – |
| `/brands/prada` | – |
| `/brands/puma` | – |
| `/brands/ralph-lauren` | – |
| `/brands/represent` | – |
| `/brands/rolex` | – |
| `/brands/sp5der` | – |
| `/brands/stone-island` | – |
| `/brands/stussy` | 0 / 14 / 41.1 |
| `/brands/supreme` | – |
| `/brands/the-north-face` | – |
| `/brands/timberland` | – |
| `/brands/travis-scott` | – |
| `/brands/ugg` | – |
| `/brands/under-armour` | – |
| `/brands/valentino` | – |
| `/brands/versace` | – |
| `/brands/yeezy` | – |
| `/brands/zegna` | – |
| `/categories` | 0 / 8 / 4.9 |
| `/categories/accessories` | 0 / 1 / 1 |
| `/categories/bags` | – |
| `/categories/coats-and-jackets` | 0 / 2 / 8 |
| `/categories/electronics` | 0 / 7 / 9.1 |
| `/categories/hoodies-and-pants` | 0 / 1 / 65 |
| `/categories/shoes` | 0 / 7 / 7.1 |
| `/categories/tshirts-and-shorts` | 0 / 7 / 7.9 |
| `/contact` | – |
| `/editorial-policy` | – |
| `/feed.xml` | – |
| `/guides` | 1 / 335 / 7 |
| `/guides/how-to-buy-from-1688` | – |
| `/guides/what-are-qc-photos` | 0 / 115 / 30.3 |
| `/how-to-buy-from-taobao` | – |
| `/how-to-buy-from-weidian` | 0 / 52 / 18.4 |
| `/how-to-declare-parcels` | 0 / 3 / 1 |
| `/how-to-use-boonbuy` | 1 / 10 / 3.7 |
| `/latest-finds` | 0 / 3 / 10.3 |
| `/privacy-policy` | – |
| `/streetwear-finds` | 0 / 3 / 12.7 |
| `/summer-finds` | – |
| `/terms` | – |
| `/trending` | – |
| `/winter-finds` | – |

## Also

- Remove `/feed.xml` from the sitemap (it's an RSS feed, not a page; it stays live).
- Search Console shows `/?brand=…` and `/?page=2` URLs with impressions. Check they canonicalize to `/brands/<brand>` and `/`.
- `/brands/stussy` ranks at 41 while `/collections/best-stussy-finds` ranks at 11.7. After the redirect, Google should move the collection's position to the brand page; watch it.
- `/guides` (335 impressions) and `/boonbuy-review` (473) are kept as they are.

- `/boonbuy-stats` stays (it is on the strategic-page list in `scripts/seo-regression.mjs`), so the map has 208 retired pages, not 209.
- `src/data/consolidated-page-redirects.json` also lists 18 older redirects (for example `/guides/what-is-boonbuy` → `/boonbuy`) that pages still linked to, so internal links skip those hops too. Their redirect targets are unchanged.

## How it ships (after approval)

One branch, as on LitBuyFinds: the map in one JSON file spread into `next.config.ts` redirects, internal links retargeted with a test that fails on chains, sitemap excludes redirected and noindexed URLs, `noindex` on thin `/find` pages. Build, SEO regression and a live check of every redirect before and after deploy. Deploy only on your OK.
