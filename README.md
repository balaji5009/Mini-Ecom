This repository contains the frontend for a professional, responsive Online E-Commerce Store.
It’s designed as a production-style UI that’s easy to integrate with a Java Spring Boot backend (REST API + JWT). The UI includes features customers expect in a retail application: product browsing, search & filters, cart & checkout flow, order history, and a basic admin panel for product management.

Goal: Provide a clean, modular, and reusable frontend that demonstrates full-stack readiness and can be used in interviews / portfolio.

✨ Features

Home page with hero banner, featured products, and category highlights

Product catalog with grid layout, search, filters, sorting (price, rating)

Product details page with image gallery and “Add to Cart”

Shopping cart with quantity selector, subtotal, remove item

Checkout page with Billing & Shipping form and payment simulation

Order confirmation and Order History page (past orders with status)

User Authentication UI (Login / Signup) with JWT placeholders

Role-based navigation (User, Admin) — Admin panel to CRUD products and manage orders

Responsive design (desktop / tablet / mobile)

Demo (dummy) data for products, users, and orders for testing

Placeholder API calls ready to point to /api/* endpoints

🧰 Tech Stack

Frontend: React.js (create-react-app / Vite)

Styling: Tailwind CSS (recommended) or Bootstrap (optional)

Charts / UI widgets: Recharts / simple custom components

Icons: FontAwesome or Lucide

Mock API: JSON Server (for local dummy backend) or a mock service

PDF/Export (optional): jsPDF, FileSaver.js

📁 Project Structure (Suggested)
erp-ecommerce-frontend/
├── public/
├── src/
│   ├── api/                 # API service wrappers (axios/fetch)
│   │   └── index.js
│   ├── assets/              # images, icons
│   ├── components/          # Reusable UI components (Header, Footer, Card, Modal)
│   ├── contexts/            # Auth context, Cart context
│   ├── pages/
│   │   ├── Home/
│   │   ├── Shop/
│   │   ├── ProductDetails/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   ├── Orders/
│   │   └── Admin/
│   ├── routes/              # Route definitions & protected routes
│   ├── utils/               # helpers, constants
│   ├── App.jsx
│   └── index.jsx
├── db.json                  # Dummy data for json-server
├── package.json
└── README.md

🔗 Backend API Endpoints (Placeholders)

These endpoints are expected from a Spring Boot backend. The frontend contains placeholder requests to these endpoints; replace BASE_URL with your backend URL (e.g., http://localhost:8080/api).

Auth

POST /api/auth/signup
Request

{ "username": "jdoe", "email": "jdoe@mail.com", "password": "Password123" }


Response

{ "message": "User created" }


POST /api/auth/login
Request

{ "username": "jdoe", "password": "Password123" }


Response

{ "token": "eyJhbGci...", "role": "USER", "username": "jdoe" }

Products

GET /api/products — fetch product list (supports query params ?q=search&category=xx&page=1&sort=price_asc)
Response (array)

[
  { "id": 1, "name": "Running Shoes", "price": 49.99, "rating": 4.5, "category": "Footwear", "images": ["..."], "stock": 34 }
]


GET /api/products/{id} — fetch product details

POST /api/products — (Admin) create product

PUT /api/products/{id} — (Admin) update product

DELETE /api/products/{id} — (Admin) delete product

Cart

GET /api/cart — get cart items for user

POST /api/cart — add item { "productId": 1, "qty": 2 }

PUT /api/cart/{itemId} — update qty

DELETE /api/cart/{itemId} — remove item

Orders

POST /api/orders — place order (billing & cart)
Request

{
  "userId": 10,
  "items": [{ "productId": 1, "qty": 2 }],
  "billing": { "name": "John Doe", "address": "...", "city": "...", "zip": "..." },
  "paymentMethod": "CARD"
}


Response

{ "orderId": "ORD-1001", "status": "PENDING", "total": 99.98 }


GET /api/orders — list user orders

GET /api/orders/{id} — order details

PUT /api/orders/{id}/status — (Admin) update order status

🛠 Installation & Local Setup (Frontend)

This assumes Node.js and npm are installed.

# Clone the repo
git clone https://github.com/your-username/erp-ecommerce-frontend.git
cd erp-ecommerce-frontend

# Install dependencies
npm install

# Start the development server
npm start

Run a Dummy Backend (JSON Server)

You can use json-server to mock the API locally with db.json.

# Install json-server globally (if not installed)
npm install -g json-server

# Start json-server
json-server --watch db.json --port 5000
# Now the base API URL is http://localhost:5000


Adjust your frontend BASE_URL to http://localhost:5000 in src/api/index.js for testing.

🧾 Dummy Data Examples (db.json snippet)
{
  "products": [
    { "id": 1, "name": "Classic T-Shirt", "price": 19.99, "rating": 4.2, "category": "Apparel", "stock": 120, "images": ["/assets/p1-1.jpg"], "description": "Comfortable cotton tee." },
    { "id": 2, "name": "Wireless Headphones", "price": 79.99, "rating": 4.6, "category": "Electronics", "stock": 20, "images": ["/assets/p2-1.jpg"], "description": "Noise-cancelling." }
  ],
  "users": [
    { "id": 1, "username": "admin", "email": "admin@store.com", "role": "ADMIN" },
    { "id": 2, "username": "jane", "email": "jane@store.com", "role": "USER" }
  ],
  "orders": [
    { "id": "ORD-1001", "userId": 2, "total": 99.98, "status": "DELIVERED", "date": "2025-09-05" }
  ],
  "cart": []
}

♿ Accessibility & Responsiveness

Ensure all interactive elements (buttons/links/forms) are keyboard-navigable.

Use semantic HTML tags and aria- labels where necessary.

Responsive breakpoints: mobile (≤640px), tablet (641–1024px), desktop (>1024px).

✅ Recommended Components (for reusability)

Header / Footer

ProductCard (image, title, price, rating, add-to-cart)

ProductGrid + Pagination

SearchBar + Filters

CartSidebar or CartPage

ProtectedRoute (for auth-protected pages)

AdminCRUDForm for product create/edit

🧩 Integration Notes (connect to Spring Boot backend)

Spring Boot should expose /api/* endpoints (CORS enabled).

For JWT auth:

After login, backend returns a token (JWT). Store in localStorage or secure cookie.

Attach Authorization: Bearer <token> header for protected requests.

For file uploads (product images), consider a separate /api/uploads endpoint (backend handles multipart/form-data).

🖼️ Screenshots (Add to /screenshots folder)

Add screenshots after building:

screenshots/home.png

screenshots/shop.png

screenshots/product-details.png

screenshots/cart.png

screenshots/checkout.png

screenshots/orders.png

screenshots/admin.png

Include them in README like:

![Home](./screenshots/home.png)
![Product Details](./screenshots/product-details.png)

🛠️ Scripts (package.json examples)
"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build",
  "test": "react-scripts test",
  "lint": "eslint ./src",
  "format": "prettier --write ."
}

🚀 Deployment

Frontend: Vercel, Netlify, or GitHub Pages for static hosting.

Backend: Heroku, Render, AWS Elastic Beanstalk, or Docker on ECS.

When deploying, set REACT_APP_API_BASE_URL (or similar) to the production backend URL.

♻️ Future Enhancements

Full Spring Boot backend with database (MySQL/Postgres), Spring Security, JWT, and file storage.

Payment gateway integration (Stripe/PayPal sandbox).

Caching & pagination on backend for performance.

Admin role: analytics dashboard, sales reports, stock notifications.

Unit & integration tests (Jest/RTL for frontend).
