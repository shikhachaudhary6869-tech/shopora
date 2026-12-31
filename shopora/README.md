# Shopora – Modern E-Commerce Store

A responsive online storefront built with React and Vite for Web Development Internship – Milestone Project 2. Products are fetched live from Fake Store API.

## Features

- Product listing and featured (top rated) products
- Case-insensitive search by title
- Category filter and price sorting, which work together with search
- Filters kept in the URL, so they survive a refresh and the Back button
- Product details page with quantity selector and related products
- Cart with quantity controls, subtotals, total items and grand total
- Cart and wishlist saved in localStorage
- Live cart badge and toast notifications
- Loading skeletons, friendly error messages and retry buttons
- Custom 404 page, back-to-top button, product count
- Responsive layout with a mobile menu

## Technologies

React, Vite, JavaScript (ES6+), React Router DOM, Context API, Fetch API, localStorage, plain CSS, Lucide React.

## API

Base URL: `https://fakestoreapi.com` (no key needed)

| Purpose | Endpoint |
| --- | --- |
| All products | `/products` |
| One product | `/products/:id` |
| Categories | `/products/categories` |
| By category | `/products/category/:categoryName` |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home and product listing |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `*` | 404 Not Found |

## Folder structure

```
shopora/
├── public/            favicon, Netlify redirects
├── screenshots/       add your screenshots here
├── src/
│   ├── assets/
│   ├── components/    reusable UI pieces
│   ├── context/       cart, wishlist and toast providers
│   ├── hooks/         useFetch, useProducts, useLocalStorage, useStore
│   ├── pages/         Home, ProductDetails, Cart, NotFound
│   ├── services/      api.js
│   ├── styles/        CSS files
│   ├── utils/         price formatting, cart maths, filtering
│   ├── App.jsx        routes
│   └── main.jsx       entry point and providers
├── index.html
├── vercel.json
├── netlify.toml
└── vite.config.js
```

## Installation and running locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview
```

## Deployment

The SPA rewrite rules are included, so refreshing `/cart` or `/product/1` works.

**Vercel:** push to GitHub, choose *Add New → Project* on vercel.com, import the repository (framework: Vite) and click *Deploy*.

**Netlify:** push to GitHub, choose *Add new site → Import an existing project*, select the repository and deploy. Build command `npm run build`, publish directory `dist`.

## Screenshots

_Add images to the `screenshots` folder, then replace these lines._

- Desktop: `![Desktop](screenshots/desktop.png)`
- Mobile: `![Mobile](screenshots/mobile.png)`

## Links

- Live website: _add your deployment URL_
- GitHub repository: _add your repository URL_

## AI usage disclosure

AI tools (Claude by Anthropic) were used for development assistance: generating and structuring the code, styling, debugging, testing and helping me understand the implementation.
