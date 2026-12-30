# Loro · Cashmere collection

A responsive storefront concept exploring editorial typography, product photography and a long-form brand story. Browse the [page components](src/components) or run the Vite site locally.

## Local preview

Use Node 22 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to produce the static site in `dist/`. Use `npm run preview` to inspect that build locally.

## Scope

The collection, heritage and craftsmanship sections are presentation components. Shopping and newsletter controls are interface mockups. There is no checkout, payment service or mailing list. Images load from external hosts.

The original Bolt project export is preserved in Git history. The React and TypeScript source now lives directly in this repository.

## Change a collection item

Start in [ProductShowcase.tsx](src/components/ProductShowcase.tsx). Find the item by its displayed name and edit its entry in the product list. Keep its ID stable so React can track the card. If you replace a photograph, check that the name still describes the item pictured.

In the local preview, compare the card at phone and desktop widths. Check that the photograph loads and that the name and price fit without overlapping. If an image is blank, inspect its request in the browser’s Network panel before changing the layout.
