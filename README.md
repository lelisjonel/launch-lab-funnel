# Launch Lab — sales funnel concept

A complete five-step sales funnel built with Astro by [Jonel Lelis](https://jonel.dev). Launch Lab is fictional: no emails are sent and no payment is taken.

1. **Opt-in** (`/`): free 5-day email sprint (lead magnet)
2. **One-time offer** (`/offer`): tripwire with a real per-visitor 15-minute deadline
3. **Checkout** (`/checkout`): prefilled order form with an order bump
4. **Upsell** (`/upsell`): one-click add-on
5. **Confirmation** (`/welcome`): receipt and next steps

A floating "Funnel map" lets portfolio visitors see the structure and jump between steps. State (lead, purchases, deadline) lives in `localStorage`.

```bash
npm install
npm run dev
```

Offers and copy live in `src/data/funnel.ts`.
