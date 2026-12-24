# Starlight Plum Cakes

A modern **Festive Nordic Red & White** Christmas plum cake bakery storefront built with React, Vite, Tailwind CSS, Framer Motion, and `lucide-react`.

## Features

- **Nordic Red & White UI:** Crisp snow-white cards (`#FFFFFF`) on alabaster (`#F6F7F8`), cranberry red (`#C81E2B`) highlights, and pine green (`#1B4D3E`) badges.
- **Bento Hero Showcase:** Featured cranberry promo card paired with quick-add cards for the **Nordic Celebration Hamper** and **Family Non-Alcoholic Plum** loaf.
- **Filterable Shop Grid:** Browse 6 products across `All Items`, `Signature Cakes`, `Alcohol-Free`, and `Gift Hampers`. Each card includes an interactive `500g` / `1kg` toggle with live INR (`₹`) pricing and instant **Add to Cart** feedback.
- **Slide-Over Cart Drawer:** Sticky cart panel with live `+` / `−` quantity steppers, item removal, **Brushed Keepsake Tin Upgrade (`+₹220`)** option, Delivery vs. Store Pickup toggle, custom gift card note, and pre-filled **WhatsApp Checkout**.
- **Ingredients & FAQ Bento Section:** 12-ingredient sourcing checklist alongside an expandable FAQ accordion.
- **Responsive Design:** Adapts cleanly across mobile, tablet, and desktop viewports with a floating cart pill for quick access while scrolling.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── bakeryData.js       # Bakery info, products, INR pricing, ingredients, FAQs
    └── components/
        ├── Navbar.jsx          # Announcement bar, navigation & live cart badge
        ├── HeroBanner.jsx      # Split cranberry hero & bento promo cards
        ├── TrustStrip.jsx      # Key bakery highlights strip
        ├── ProductGrid.jsx     # Category filters & interactive product cards
        ├── IngredientsAndFAQ.jsx
        ├── CartDrawer.jsx      # Slide-over cart & WhatsApp order builder
        └── Footer.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

> **Windows PowerShell note:** If script execution policy blocks `npm`, use `npm.cmd` (for example, `npm.cmd install` and `npm.cmd run dev`).

## Customization

All bakery details—including `whatsappNumber`, address, pickup hours, product names, `500g` / `1kg` INR prices, ingredients, and FAQ items—can be updated in [`src/data/bakeryData.js`](src/data/bakeryData.js).

## License

Private / © 2026 Starlight Plum Cakes.

