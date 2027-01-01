# Tea Clock

A small demo store that sells teas and clocks. It exists to show how agents can update and manage a site.
Built with Next.js, Tailwind and Stripe Checkout in test mode.

## Run it

1. `npm install`
2. Copy `.env.example` to `.env.local` and add your [Stripe test keys](https://dashboard.stripe.com/test/apikeys).
3. `npm run dev`, then open http://localhost:3000

Pay with card `4242 4242 4242 4242`, any future date and any CVC. Live keys are refused.

## Where things are

| To change | Edit |
| --- | --- |
| Products, prices, copy | `lib/products.ts` |
| Colors and fonts | `app/globals.css` |
| Product drawings | `components/product-art.tsx` |
| Home page | `app/page.tsx` |
| Checkout | `app/checkout/` |

`npm test` checks the cart and catalog. `npm run build` checks types.

## Deploy

Vercel deploys `main` on every push. Set both variables from `.env.example` in the Vercel project, then redeploy.
