# Haram Aquatics

A product catalog for Haram Aquatics in Lahore. Customers order on WhatsApp. There is no cart and no checkout.

Plants, shrimp, and driftwood use the shop's rates in `src/data/live-rates.ts`. Equipment, stones, dry stock, and cube tanks in `src/data/catalog.ts` are still marked sample. Change a price in those files and every card, bundle total, and product page follows.

## Shop details

Edit `src/data/site.ts` for the name, tagline, city, delivery line, WhatsApp number, and social links.

- Display number: `0332-8421247`
- WhatsApp link number: `923328421247`
- Facebook and Instagram icons hide if their URL is empty

## Products

Edit `src/data/catalog.ts`. The types in `src/data/types.ts` are the contract an admin screen can write later. Pages only read the catalog.

Each category has its own fields (plants, shrimp, wood and stones, dry stock, equipment, cube tanks). Bundles point at product ids, so their totals are not a second price list.

## Run

```bash
npm install
npm test
npm run dev
```

`npm run build` typechecks and writes a static `dist/` folder.
