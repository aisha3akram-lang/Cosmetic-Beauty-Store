# Cosmetic Beauty Store

> "Your daily dose of authentic beauty, delivered across Pakistan."

A luxury minimalist, Netlify-ready e-commerce storefront built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **React Router**, and **Lucide React**. All cart state, filtering, search, sorting, and monetary calculations run client-side with `localStorage` persistence—requiring no backend server or database.

## Key Features

- **Complete Catalog**: 37 curated beauty products across 7 categories with exact PKR pricing.
- **Luxury Boutique Design**: Warm Beige (`#E9DFD3`), Ivory White (`#F5EFE7`), Champagne Gold (`#C2A17E`), Taupe (`#8A6B54`), and Dark Brown (`#4A3C32`) palette with editorial serif typography (`Cormorant Garamond`) paired with `Plus Jakarta Sans`.
- **Search, Filter & Sort**: Client-side product search by name, category filtering, price sorting (low to high / high to low), and quick filter reset.
- **Product Detail Views**: Dedicated page for every product with image framing, category navigation, quantity selector, add-to-cart action, and related products.
- **Persistent Shopping Cart**: Slide-over bag preview and dedicated Cart page backed by `localStorage`.
- **Decimal-Safe Pricing Engine**: All calculations operate in integer **paisa** to avoid floating-point rounding errors:
  - `Item Total = Product Price × Quantity`
  - `Subtotal = Sum of All Item Totals`
  - `Tax (17%) = Subtotal × 17%`
  - `Delivery Charges = Rs. 150` (charged once per order when cart is non-empty)
  - `Final Total = Subtotal + Tax + Delivery Charges`
- **Demonstration Checkout & Confirmation**: Form validation for required delivery fields across Pakistan provinces, empty-cart guard, simulated order placement, and confirmation receipt persisted in `sessionStorage` for safe refresh.
- **Editable Policy Pages**: Delivery Information, Return Policy, Privacy Policy, and Terms & Conditions. (About Us and Contact Us pages are intentionally excluded for a future phase.)

## Project Structure

```
cosmetic-beauty-store/
├── public/
│   └── _redirects          # Netlify SPA fallback routing
├── src/
│   ├── assets/images/      # Studio boutique & category photography
│   ├── components/         # Reusable header, footer, cards, drawer, visuals
│   ├── context/            # Cart & toast state provider with localStorage sync
│   ├── data/               # 37 products, 7 categories & editable policy content
│   ├── pages/              # Home, Shop, ProductDetails, Cart, Checkout, Confirmation, Policies
│   ├── types/              # Shared TypeScript interfaces
│   ├── utils/              # Price math (integer paisa), formatting & cart helpers
│   ├── App.tsx             # Route definitions & layout shell
│   ├── index.css           # Theme tokens & base styles
│   └── main.tsx            # Entry point
├── index.html
├── netlify.toml
├── package.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This outputs the static site to the `dist/` directory, ready for deployment.

## Deploying to Netlify

### Option 1: Drag & Drop
1. Run `npm run build`.
2. Go to [Netlify](https://app.netlify.com/) and drag the generated `dist/` folder into the deploy dropzone.

### Option 2: Git Repository
1. Push the project to GitHub, GitLab, or Bitbucket.
2. Create a new site in Netlify and link the repository.
3. Confirm the build settings (pre-configured via `netlify.toml`):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. SPA route refreshes are automatically handled by both `netlify.toml` and `public/_redirects`.

## Notes

- No environment variables or API keys are required for the frontend storefront.
- Checkout simulates order placement for demonstration purposes; no real payment is processed or transmitted to a server.
- Policy pages contain editable template guidance—review and insert your exact business timelines and legal terms before going live.
