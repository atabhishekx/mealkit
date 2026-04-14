# 🏗️ Project Architecture Overview

## System Architecture

```
                         PRESENTATION LAYER
                    ┌─────────────────────────┐
                    │   Browser (Frontend)    │
                    │                         │
                    │  Views:                 │
                    │  ├─ Homepage            │
                    │  ├─ Cart                │
                    │  ├─ Orders              │
                    │  └─ Auth                │
                    │                         │
                    │  Styling:               │
                    │  └─ style.css           │
                    │                         │
                    │  Logic:                 │
                    │  ├─ main.js             │
                    │  ├─ cart.js             │
                    │  ├─ orders.js           │
                    │  └─ auth.js             │
                    └───────────┬─────────────┘
                                │ HTTP/JSON
                                ▼
                        APPLICATION LAYER
                    ┌─────────────────────────┐
                    │   Node.js + Express    │
                    │   (localhost:5000)      │
                    │                         │
                    │  Routes:                │
                    │  ├─ /api/auth/*         │
                    │  ├─ /api/products/*     │
                    │  └─ /api/orders/*       │
                    │                         │
                    │  Controllers:           │
                    │  ├─ auth.js             │
                    │  ├─ products.js         │
                    │  └─ orders.js           │
                    │                         │
                    │  Middleware:            │
                    │  ├─ Session mgmt        │
                    │  ├─ CORS                │
                    │  └─ Body Parser         │
                    └───────────┬─────────────┘
                                │ MongoDB Queries
                                ▼
                            DATA LAYER
                    ┌─────────────────────────┐
                    │  MongoDB Atlas Cloud    │
                    │  (Database: meal-kit)   │
                    │                         │
                    │  Collections:           │
                    │  ├─ users (Schemas)     │
                    │  │  ├─ username         │
                    │  │  ├─ email            │
                    │  │  └─ password (hash)  │
                    │  │                      │
                    │  ├─ products            │
                    │  │  ├─ name             │
                    │  │  ├─ price            │
                    │  │  ├─ ingredients      │
                    │  │  ├─ recipe steps     │
                    │  │  └─ nutrition        │
                    │  │                      │
                    │  └─ orders              │
                    │     ├─ userId           │
                    │     ├─ items            │
                    │     ├─ total            │
                    │     └─ status           │
                    │                         │
                    │  Authentication:        │
                    │  └─ Mongoose + bcryptjs │
                    └──────────────────────────┘
```

## Data Flow Diagrams

### 🔐 Authentication Flow

```
User → Login Page (auth.html)
  ↓
JavaScript (auth.js) collects credentials
  ↓
POST /api/auth/login
  ↓
Express Route → Fetch User from MongoDB
  ↓
Compare Password with bcryptjs
  ↓
Create Session
  ↓
Return Success → Redirect to Home
  ↓
JavaScript updates UI with username
```

### 🛒 Shopping Cart Flow

```
Homepage → View Meal Cards
  ↓
Click "Add Kit"
  ↓
JavaScript (main.js) → Add to localStorage
  ↓
Update Cart Count Badge
  ↓
Show Notification
  ↓
Navigate to Cart Page
  ↓
JavaScript (cart.js) → Load from localStorage
  ↓
Display Items with Quantity Controls
  ↓
Calculate Total + Tax + Delivery
```

### 📦 Order Placement Flow

```
Cart Page → Fill Delivery Address
  ↓
Proceed to Checkout Button
  ↓
POST /api/orders
  ↓
Express Route → Save to MongoDB
  ↓
Clear localStorage Cart
  ↓
Redirect to Orders Page
  ↓
GET /api/orders/user/orders
  ↓
Display All User Orders
```

## File Organization

### Backend Structure

```
Backend/
├── Models (Mongoose Schemas)
│   ├── User.js ─────────────── userSchema + password hashing
│   ├── Product.js ──────────── product details & recipes
│   └── Order.js ─────────────── order & items tracking
│
├── Routes (Express Endpoints)
│   ├── auth.js ──────────────── signup, login, logout, me
│   ├── products.js ──────────── CRUD meals + filtering
│   └── orders.js ────────────── create, retrieve orders
│
└── server.js ────────────────── Main Express app + MongoDB connection
```

### Frontend Structure

```
Frontend/
├── Views (HTML Pages)
│   ├── index.html ──────────────── Hero + Meal Grid + "How It Works"
│   ├── cart.html ───────────────── Cart Items + Summary
│   ├── orders.html ─────────────── Order History
│   └── auth.html ───────────────── Sign Up / Login
│
├── Styles (CSS)
│   └── style.css ───────────────── 850+ lines (Colors, Animations, Layout)
│       ├── Root Variables ─────── Colors & Spacing
│       ├── Navbar ──────────────── Sticky navigation
│       ├── Hero Section ────────── Landing area
│       ├── Meal Cards ──────────── Product displays
│       ├── Cart Page ──────────── Shopping layout
│       ├── Auth Forms ──────────── Login/Signup
│       ├── Modal ───────────────── Recipe popups
│       └── Responsive ──────────── Mobile breakpoints
│
└── Logic (JavaScript)
    ├── main.js ─────────────────── Load products, filter, modals
    ├── cart.js ─────────────────── Cart management, checkout
    ├── orders.js ───────────────── Display order history
    └── auth.js ─────────────────── Login/signup forms
```

## API Endpoints

```
Authentication
├── POST   /api/auth/signup       → Create new account
├── POST   /api/auth/login        → User login
├── POST   /api/auth/logout       → User logout
└── GET    /api/auth/me           → Get current user

Products
├── GET    /api/products          → All meals (with category filter)
├── GET    /api/products/:id      → Single meal details
└── POST   /api/products          → Add new meal

Orders
├── POST   /api/orders            → Place new order
├── GET    /api/orders/user/orders → User's orders
└── GET    /api/orders/:id        → Single order
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  username: String (unique, min 3),
  email: String (unique, validated),
  password: String (hashed with bcryptjs),
  createdAt: Date (auto)
}
```

### Product Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: String (enum: vegetarian, non-vegetarian, vegan),
  cookTime: String (e.g., "20 mins"),
  difficulty: String (enum: easy, medium, hard),
  ingredients: [{
    name: String,
    quantity: String,
    unit: String
  }],
  spiceMix: String,
  recipeSteps: [{
    step: Number,
    instruction: String
  }],
  serves: Number,
  nutritionInfo: {
    calories: String,
    protein: String,
    fat: String,
    carbs: String
  },
  createdAt: Date
}
```

### Order Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [{
    productId: ObjectId (ref: Product),
    productName: String,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  orderStatus: String (enum: pending, confirmed, shipped, delivered),
  deliveryAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String
  },
  paymentMethod: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Technology Stack Summary

```
├── Frontend
│   ├── HTML5 ────────────────────── Semantic markup
│   ├── CSS3 ────────────────────── Grid, Flexbox, Animations
│   └── Vanilla JavaScript ─────── No frameworks (pure JS)
│
├── Backend
│   ├── Node.js ─────────────────── Runtime
│   ├── Express.js ──────────────── Web framework
│   ├── mongoose ────────────────── MongoDB ODM
│   └── bcryptjs ────────────────── Password hashing
│
├── Database
│   └── MongoDB Atlas ───────────── Cloud database
│
└── Session & Middleware
    ├── express-session ────────── Session management
    ├── body-parser ────────────── JSON parsing
    └── cors ────────────────────── Cross-origin requests
```

## Deployment Ready

```
To Deploy:
├── Backend → Heroku / Railway / Render
├── Frontend → Vercel / Netlify / GitHub Pages
└── Database → MongoDB Atlas (already cloud-hosted)
```

## Security Features

```
✅ Password Hashing ────── bcryptjs (10 salt rounds)
✅ Session Management ──── express-session
✅ CORS Enabled ───────────── Prevents unwanted requests
✅ Input Validation ────────── Basic form validation
✅ SQL Injection ──────────── Not applicable (NoSQL)
✅ Environment Secrets ──── .env file
```

---

**Architecture designed for learning and scalability!**
