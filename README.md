# Factori storefront prototype

## Product sharing and SEO

`npm run build` creates static product URL directories from the illustrative DummyJSON catalog when the endpoint is reachable. Each page includes product-specific Open Graph and Twitter metadata, a canonical URL, and an image in the initial HTML response so messaging crawlers can render a product card. A small local SEO cache keeps share previews buildable when the API is offline; after an online build, `npm run refresh:seo-cache` can refresh it. The sample product pages use `noindex` because this catalog is not Factori inventory or pricing. The generated sitemap contains the home page only.

On Vercel, the build uses the project's production domain for canonical URLs and share previews automatically. Set `VITE_SITE_URL` only if you need to override that domain. Local builds default to `http://localhost:5173`. The product catalog is fetched from DummyJSON at build time and runtime, with a local cache fallback for static page generation.

Vercel uses the included `vercel.json` SPA rewrite so direct visits to React Router paths such as `/live-stock-board` load correctly. Product-specific static preview pages are generated under `dist/products/` during the build.

## Stock board demo

`/live-stock-board` is an explicitly simulated stock board. For an authorized SSE service, set `VITE_STOCK_EVENTS_URL`; messages should be JSON objects with `productId` and optional `quantity` and `price` fields. Keep any inventory credentials and webhook secrets on the server, never in `VITE_*` client variables.

WhatsApp actions open a prefilled request link. Set the optional public `VITE_WHATSAPP_BUSINESS_NUMBER` to choose the business chat. Automated opt-in storage and outbound restock/price-drop alerts require a backend and WhatsApp Business integration; the prototype does not send or register those alerts.

The delivery PIN is stored only in the local browser and does not check serviceability. The sample-request form prepares an email draft for review; it does not send a request or arrange shipping. The bulk planner's 5% and 10% quantity discounts, default 18% GST scenario, API price, and profit estimate are illustrative inputs, not Factori quotes or tax guidance. WhatsApp catalog briefs include image URLs, product links, planning quantities, and sample totals; they do not attach product image files.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
