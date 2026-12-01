# Leawo.in

Independent Leawo guide for India — Astro static site deployed to GitHub Pages (GitHub Actions).

## Edit quickly
- **Affiliate ID, links, coupon banner, ₹ exchange rate:** `src/data/site.ts`
  (set `PROMO.enabled: true` + code to show the coupon everywhere; update `INR_RATE` from time to time)
- **Products (25 pages):** `src/data/products.ts` — add an entry = new page, sitemap & llms.txt entry
- **Buying guides by need (10 pages):** `src/data/categories.ts`
- **Add a guide:** new `.md` file in `src/content/guides/` (copy an existing one)

Every push to `main` rebuilds and redeploys automatically.
