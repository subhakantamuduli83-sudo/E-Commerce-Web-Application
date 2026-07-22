# AuraStore - E-Commerce Web Application

A full-stack online store application featuring product management, user login with role-based access control (Admin / Customer), dynamic shopping cart, checkout, live order tracking with status timeline, and an interactive Admin console.

Built with **Node.js**, **Express**, **MongoDB (Mongoose)**, and **React (Vite)**.

---

## ✨ Key Features

- 🛍️ **Product Catalog & Management**: Search, category filters, price range slider, sorting options, and Admin CRUD.
- 👤 **Role-Based Authentication**: Secure JWT login with distinct permissions for Customers and Store Administrators.
- 🛒 **Interactive Shopping Cart & Checkout**: Slide-over cart drawer with promo code support (`AURA10`), recipient address form, payment options, and order placement.
- 🚚 **Live Order Tracking**: Visual progress stepper (`Order Placed` ➔ `Processing` ➔ `Shipped` ➔ `Out for Delivery` ➔ `Delivered`) searchable by tracking code (`TRK-...`).
- 👑 **Admin Console**: Store overview analytics (revenue, order counts, customer numbers, low-stock alerts) and fulfillment status manager.
- 🎨 **Sleek Modern UI**: Custom glassmorphic dark theme, Google Fonts (`Outfit` & `Inter`), responsive layout, and toast notifications.

---

## 🔑 Demo Credentials

For quick evaluation without manual signup:

| Role | Email | Password | Features |
| :--- | :--- | :--- | :--- |
| **👑 Admin** | `admin@store.com` | `admin123` | Analytics, Inventory CRUD, Order Status Management |
| **👤 Customer** | `user@store.com` | `user123` | Catalog, Cart, Checkout, Order History & Live Tracking |

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Lucide Icons, Custom CSS (Glassmorphism design system)
- **Backend**: Node.js, Express.js, JWT, BcryptJS, CORS
- **Database**: MongoDB with Mongoose schemas (includes automatic embedded fallback database)

---

## 🚀 Getting Started

### 1. Clone Repository
```bash
git clone https://github.com/subhakantamuduli83-sudo/E-Commerce-Web-Application.git
cd E-Commerce-Web-Application
```

### 2. Install & Start Backend
```bash
cd backend
npm install
npm start
```
*Backend API runs at `http://localhost:5001`*

### 3. Install & Start Frontend
```bash
cd ../frontend
npm install
npm run dev
```
*Frontend Web App runs at `http://localhost:3001`*

---

## 📜 License

MIT License. Designed & Developed by Subhakanta Muduli.
