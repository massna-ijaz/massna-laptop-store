# Massna Laptop Store

A full-stack laptop store web app. Shoppers can browse laptops by brand, view specs, add them to a cart and place an order.

## Features

- Home page, all products page and shop by brand (Samsung, Apple, Dell, Lenovo)
- Product details with processor, RAM, storage, display, battery and OS
- Cart saved in the browser with `localStorage`
- Checkout form that saves orders to MongoDB
- Responsive layout with Tailwind CSS

## Tech stack

- **Frontend:** React 19, Vite, React Router, Tailwind CSS 4, axios
- **Backend:** Node.js, Express 5, Mongoose, MongoDB

## Run locally

You need Node.js and a running MongoDB.

```bash
git clone https://github.com/massssssssssna/massna-laptop-store.git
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

## About the commit history

I built this project locally in December 2025 and uploaded it to GitHub in December 2026. The older commits were created at upload time and dated from each file's last saved date.

## Author

[Massna Ijaz](https://github.com/massssssssssna)
