# eStore

eStore is a full-stack shopping application. Customers can browse products, create an account, manage delivery addresses, add products to a cart, and place orders. The application also includes seller and administrator API routes for store operations.

## Features

- Product catalog with search and filtering
- Product details, pricing, images, and available options
- Account registration, login, and profile management
- Shopping cart and quantity updates
- Saved delivery addresses and checkout
- Order placement and order confirmation details
- Wishlist, reviews, and seller order endpoints

## Technology

- **Client:** React, Vite, React Router, Redux Toolkit, Tailwind CSS
- **Server:** Node.js, Express, Mongoose
- **Database:** MongoDB

## Prerequisites

- Node.js and npm
- MongoDB running locally on `127.0.0.1:27017`

The server connects to the `fullStack-ecommerce` database and listens on port `8000`. The Vite client runs on port `5173` and proxies `/api` and `/uploads` requests to the server.

## Run locally

Start the backend in one terminal:

```powershell
cd server
npm install
npm start
```

Start the frontend in another terminal:

```powershell
cd client
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`).

## Useful commands

Run these from the `client` directory:

```powershell
npm run build
npm run lint
npm run preview
```

The server uses `npm start` to run `nodemon app`.

## API route groups

The backend exposes these route prefixes:

| Prefix | Purpose |
| --- | --- |
| `/api/user` | Registration, login, profile, and account operations |
| `/api/product` | Product catalog and product management |
| `/api/cart` | Shopping cart operations |
| `/api/address` | Delivery address operations |
| `/api/order` | Checkout and order operations |
| `/api/review` | Product reviews |
| `/api/wishlist` | Wishlist operations |
| `/api/seller/order` | Seller order operations |

Authentication is handled using a cookie named `token`. The client sends credentialed requests to the API.

## Project structure

```text
client/   React frontend and Vite configuration
server/   Express API, MongoDB models, routes, and controllers
```
