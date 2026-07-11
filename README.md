# AsadMart — E-Commerce Product Multi-Filter Sidebar

A production-style e-commerce browsing UI built with **React 18 + TypeScript + Tailwind CSS v4**. Filter a 36-product catalog by category, price range, and rating — all combined instantly, with no submit button — browse in a responsive glass-styled layout, and click any product for a quick-view.

## Screenshots

| Desktop — glass sidebar & grid | Quick View modal |
| --- | --- |
| ![Desktop grid with glass sidebar](screenshots/01-hero-light.jpg) | ![Quick view modal](screenshots/02-quick-view.jpg) |

| Dark mode | Wishlist-only view |
| --- | --- |
| ![Dark mode](screenshots/03-dark-mode.jpg) | ![Wishlist view](screenshots/04-wishlist-view.jpg) |

| Empty state | Mobile filter drawer |
| --- | --- |
| ![No results empty state](screenshots/05-empty-state.jpg) | ![Mobile drawer](screenshots/06-mobile-drawer.jpg) |

## Features

**Filtering & sorting**
- Category checklist (multi-select), dual-thumb price range slider, and minimum-star-rating radios — all combined with AND logic, filtering instantly on every change
- Free-text search across product names
- Sort by price, rating, or name
- Active filters shown as removable badges, plus a one-click "Clear All"
- Graceful null handling — with nothing selected, the full catalog shows

**Browsing**
- Click any product card (or press Enter/Space) to open a **Quick View** modal with a larger image, description, and rating
- Wishlist any product from its card or the modal; toggle a wishlist-only view from the header
- "Recently Viewed" strip — populated automatically as products scroll into view, persisted to `localStorage`
- Product count ("Showing X of Y products"), URL query-param sync so a filtered view is shareable/bookmarkable
- Dark mode (persisted), fully responsive — sidebar becomes a slide-over drawer on mobile

**UI**
- "Liquid glass" surfaces throughout (header, sidebar, modal, controls) — translucent, blurred, saturated, with a soft inner highlight
- Framer Motion for card and modal transitions

## Tech stack

- React 18 + TypeScript, Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion, React Icons
- No external state library — plain React hooks

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build
```

## Project structure

```text
src/
├── components/     # Sidebar, filters, ProductCard/Grid, QuickView modal, etc.
├── hooks/          # useProducts (filter/sort state), useRecentlyViewed
├── data/           # Mock product dataset (36 items)
├── types/          # Product, FilterState, SortOption
├── utils/          # Pure filterProducts / sortProducts functions
├── App.tsx
└── main.tsx
```

## Author

Built by **Mohammad Asad Rahmani**.
email : asadrahmani3101@gmail.com
