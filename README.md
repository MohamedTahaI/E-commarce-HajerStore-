# Beauty | By Hajar

A static, responsive beauty and makeup storefront built with HTML, CSS and vanilla JavaScript.

**Live demo:** https://e-commarce-hajerstore.vercel.app/

## Features

- Image sliders and promotional banners
- Product carousels: hot deals, face, eyes and lips, and others
- Automatic discount percentage on sale items
- Slide-in cart with quantity controls, saved in `localStorage`
- Checkout page that sends orders to Google Sheets through Google Apps Script
- Responsive layout

## Tech stack

- HTML5, CSS3, JavaScript (no framework, no build step)
- [Swiper](https://swiperjs.com/) for carousels
- [Font Awesome](https://fontawesome.com/) icons
- Google Apps Script and Google Sheets for orders

## Run locally

Products are loaded with `fetch`, so the site needs a local server. Opening `index.html` directly from disk will not show them.

```bash
git clone https://github.com/MohamedTahaI/E-commarce-HajerStore-.git
cd E-commarce-HajerStore-
python -m http.server 8000
```

Then open http://localhost:8000.

## Managing products

Edit `products.json`:

```json
{
  "id": 0,
  "img": "img/product/0.png",
  "name": "Product name",
  "price": 18,
  "old_price": 25,
  "catetory": "Face"
}
```

- `old_price` is optional; adding it marks the product as on sale.
- `catetory` (spelled this way in the code) is one of `Face`, `Eyes`, `Lips`, `Nails`, `ToolsAccessories`, `SetsRemovers`.

## Receiving orders

1. Create a Google Sheet with a tab named `Sheet1` and these column headers: `Date`, `Email`, `Name`, `Address`, `phone`, `items`, `total-price`, `count-item`.
2. In **Extensions → Apps Script**, paste the script from `Code gs.txt`.
3. Run `intialSetup` once.
4. Deploy as a **Web app** (execute as yourself, access: anyone).
5. Put the web app URL in `js/ckeckoupage.js` and in the form `action` in `checkout.html`.

## Project structure

```text
├── index.html          # Home page
├── checkout.html       # Checkout page
├── products.json       # Product catalogue
├── Code gs.txt         # Google Apps Script for orders
├── css/style.css
├── js/
│   ├── main.js         # Cart and navigation
│   ├── items_home.js   # Product rendering
│   ├── swiper.js       # Slider setup
│   └── ckeckoupage.js  # Order submission
└── img/
```

## Deployment

The site is hosted on [Vercel](https://vercel.com/). Every push to `main` is deployed automatically:

```bash
git push origin main
```

No build command or output directory is needed.

## Current limitations

Search, category filtering, favourites, login, sign-up and coupons are interface placeholders and do not work yet. No online payment is processed.
