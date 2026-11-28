# ApexMotors — React Frontend

> Hyper-luxury automotive marketplace for India.  
> Converted from Google Stitch HTML prototypes into a fully typed React + Vite + Tailwind CSS application.

---

## Quick Start

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev
# → http://localhost:5173

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## Route Map

| Path | Page | Description |
|------|------|-------------|
| `/` | Flagship Showroom | Hero, quick finder, curated collections, EMI calculator, testimonials |
| `/showroom` | Flagship Showroom | Alias for `/` |
| `/catalog` | Marketplace Catalog | Filterable grid with sort, compare drawer |
| `/superbikes` | Superbikes Catalog | Category-filtered catalog view |
| `/oem-spare-parts` | OEM Spare Parts | Category-filtered catalog view |
| `/performance-accessories` | Performance Accessories | Category-filtered catalog view |
| `/tyres-wheels` | Tyres & Wheels | Category-filtered catalog view |
| `/electronics` | Electronics | Category-filtered catalog view |
| `/vehicles/:slug` | Vehicle Detail | PDP — Porsche 911 GT3 RS (and future vehicles) |
| `/vehicle/:slug` | Vehicle Detail | Alias for `/vehicles/:slug` |
| `/checkout` | Secure Checkout | 3-step: Logistics → Payment → Authorization |

---

## Project Structure

```
frontend/
├── index.html                  # Vite HTML entry
├── vite.config.ts
├── tailwind.config.js          # Design tokens from Stitch source
├── tsconfig.json
├── postcss.config.js
├── package.json
└── src/
    ├── main.tsx                # ReactDOM entry
    ├── App.tsx                 # BrowserRouter + all Routes
    ├── index.css               # Tailwind directives + custom base layer
    │
    ├── types/
    │   └── marketplace.ts      # All TypeScript interfaces
    │
    ├── utils/
    │   └── formatters.ts       # formatINR(), calculateMonthlyEmi()
    │
    ├── data/                   # Static hardcoded data (no backend)
    │   ├── navigation.ts       # Nav items, footer links, brand assets
    │   ├── showroomData.ts     # Hero, collections, showcase, testimonials
    │   ├── catalogData.ts      # Category tree, filters, 6 catalog items
    │   ├── vehicleDetailData.ts# GT3 RS media, colors, specs, upgrades
    │   └── checkoutData.ts     # Cart items, payment methods, institutions
    │
    ├── context/
    │   └── StoreContext.tsx    # Cart / Wishlist / Compare + Toast state
    │
    ├── components/
    │   ├── common/             # MaterialIcon, ApexLogo, ToastBanner
    │   ├── layout/             # Header, Footer, MainLayout
    │   ├── showroom/           # 9 section components for ShowroomPage
    │   ├── catalog/            # CatalogToolbar, FilterSidebar, ProductCard, etc.
    │   ├── vehicle/            # MediaShowcase, ConfiguratorConsole, TechDossier, Upgrades
    │   └── checkout/           # ClientLogistics, PaymentClearing, Authorization, CommissionManifest
    │
    └── pages/
        ├── ShowroomPage.tsx
        ├── CatalogPage.tsx
        ├── VehicleDetailPage.tsx
        └── CheckoutPage.tsx
```

---

## Design System

| Token | Value |
|-------|-------|
| Primary font | "Playfair Display" (serif) |
| Body font | "Inter" (sans-serif) |
| Brand gold | `#C9A84C` (`apex-gold`) |
| Dark bg | `#0A0A0A` (`apex-black`) |
| Card bg | `#141414` (`apex-charcoal`) |
| Accent | `#1A1A2E` (`apex-midnight`) |

All Tailwind tokens are defined verbatim from the Stitch source HTML in [`tailwind.config.js`](./tailwind.config.js).

**Icon font:** [Material Symbols Outlined](https://fonts.google.com/icons) loaded via Google Fonts CDN.

**Images:** All images use `https://lh3.googleusercontent.com/aida-public/` CDN URLs from the original Stitch export.

---

## Key Features

- **EMI Calculator** — live monthly payment as principal/tenure changes (Showroom + Vehicle Detail)
- **Cart + Wishlist + Compare** — global React Context state, persists across route navigation
- **Filter Sidebar** — brand, powertrain, condition, dispatch time checkboxes + price range (Catalog)
- **Color Selector** — 5 Porsche colors with live price delta (Vehicle Detail)
- **Media Gallery** — image/video/360° toggle with audio (Vehicle Detail)
- **3-Step Checkout** — Logistics → Payment Clearing → Authorization with sticky order manifest
- **Toast Notifications** — ephemeral banners for cart/wishlist/compare actions

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Language | TypeScript 5 (strict mode) |
| Bundler | Vite 7 |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM v7 |
| Icons | Material Symbols (font) |
| Package manager | npm |

---

## Build Output

```
dist/index.html                   1.09 kB │ gzip:   0.57 kB
dist/assets/index-*.css          46.70 kB │ gzip:   7.97 kB
dist/assets/index-*.js          453.73 kB │ gzip: 130.61 kB
✓ built in 1m 31s (80 modules, 0 TypeScript errors)
```
