# Massna Laptop Store

Massna Laptop Store is a full-stack laptop shop built with React 19, Tailwind CSS 4, Express 5 and MongoDB. Shoppers can browse 12 laptops by brand, view specs, add them to a cart and place an order.

## Features

- Home page, all products page and shop by brand (Samsung, Apple, Dell, Lenovo)
- Product details with processor, RAM, storage, display, battery and OS
- Cart saved in the browser with `localStorage`
- Checkout form that saves orders to MongoDB
- Responsive layout with Tailwind CSS

## Tech stack

- Frontend: React 19, Vite, React Router, Tailwind CSS 4, axios
- Backend: Node.js, Express 5, Mongoose, MongoDB

## Run locally

You need Node.js and a running MongoDB.

```bash
git clone https://github.com/massna-ijaz/massna-laptop-store.git
cd massna-laptop-store
npm run install-all
npm run dev
```

The backend runs on http://localhost:5000 and Vite prints the frontend URL. To use another database, create `backend/.env` with `MONGODB_URI=...`.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/orders` | Create an order |
| GET | `/api/orders` | List orders |

This is a learning project. The orders list has no login, so add authentication before putting it online.

## FAQ

### Which laptops are in the demo catalog?

| Brand | Models | Price range |
|---|---|---|
| Samsung | Galaxy Book 3, Galaxy Book Pro, Galaxy Book Ultra | $999 to $1,499 |
| Apple | MacBook Air M1, MacBook Pro 14, MacBook Pro 16 | $899 to $2,499 |
| Dell | XPS 13, Inspiron 15, Alienware m15 | $699 to $1,799 |
| Lenovo | ThinkPad X1, IdeaPad 3, Legion 5 | $499 to $1,399 |

These are sample products and prices. They are listed in `frontend/src/data/products.js`.

### Do I need MongoDB to try it?

Only for orders. The catalog, product pages and cart work without a database.

### Where is the cart saved?

In the browser's `localStorage`, so it survives a page refresh and stays on the shopper's own device.

### Does the checkout take payments?

No. It asks for the name, email, phone and address, then saves the order to MongoDB.

## About the commit history

I built this project locally in December 2025 and uploaded it to GitHub in December 2026. The older commits were created at upload time and dated from each file's last saved date.

## Author

[Massna Ijaz](https://github.com/massna-ijaz), Machine Learning Engineer and Computer Vision Researcher. Portfolio: [massna-ijaz-portfolio.vercel.app](https://massna-ijaz-portfolio.vercel.app)
