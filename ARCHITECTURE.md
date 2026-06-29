# 🏗️ MPStore Architecture

## 📊 System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                          Browser                                │
│                   React Frontend (Vite)                         │
│  http://localhost:5173                                          │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTP/REST API
                           ↓ /api
┌─────────────────────────────────────────────────────────────────┐
│                     Backend Server                              │
│              Node.js + Express + TypeScript                     │
│            http://localhost:5000/api                            │
├─────────────────────────────────────────────────────────────────┤
│ Routes:                                                         │
│ • /auth       → Đăng ký, Đăng nhập                            │
│ • /products   → Danh sách, Chi tiết, Quản lý (Admin)         │
│ • /orders     → Tạo đơn, Lấy đơn, Quản lý (Admin)           │
│ • /cart       → Validate giỏ hàng                             │
└──────────────────────────┬──────────────────────────────────────┘
                           │ CRUD
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                   MongoDB Database                              │
│              mongodb://localhost:27017/mpstore                  │
├─────────────────────────────────────────────────────────────────┤
│ Collections:                                                    │
│ • users       → Tài khoản người dùng, Admin                   │
│ • products    → Sản phẩm, Giá, Stock                          │
│ • orders      → Đơn hàng, Trạng thái                          │
└─────────────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
MPStore/
│
├── 📁 frontend/                    # React App
│   ├── 📁 src/
│   │   ├── 📁 pages/              # Page components
│   │   │   ├── Home.tsx           # Trang chủ
│   │   │   ├── Products.tsx       # Danh sách sản phẩm
│   │   │   ├── Cart.tsx           # Giỏ hàng
│   │   │   ├── Orders.tsx         # Đơn hàng
│   │   │   ├── Login.tsx          # Đăng nhập
│   │   │   └── Register.tsx       # Đăng ký
│   │   │
│   │   ├── 📁 components/         # Reusable components
│   │   │   ├── Header.tsx         # Navigation bar
│   │   │   ├── Footer.tsx         # Footer
│   │   │   ├── ProductCard.tsx    # Product card
│   │   │   └── Layout.tsx         # Main layout
│   │   │
│   │   ├── 📁 services/           # API clients
│   │   │   ├── api.ts             # Axios instance
│   │   │   ├── productService.ts  # Product API
│   │   │   ├── authService.ts     # Auth API
│   │   │   └── orderService.ts    # Order API
│   │   │
│   │   ├── App.tsx                # Main app
│   │   ├── main.tsx               # Entry point
│   │   └── index.css              # Global styles
│   │
│   ├── 📄 index.html              # HTML template
│   ├── 📄 vite.config.ts          # Vite config
│   ├── 📄 tsconfig.json           # TypeScript config
│   ├── 📄 tailwind.config.js      # Tailwind config
│   ├── 📄 package.json
│   └── 📄 README.md
│
├── 📁 backend/                     # Express API
│   ├── 📁 src/
│   │   ├── 📁 routes/             # API routes
│   │   │   ├── auth.ts            # Authentication
│   │   │   ├── products.ts        # Product endpoints
│   │   │   ├── orders.ts          # Order endpoints
│   │   │   └── cart.ts            # Cart endpoints
│   │   │
│   │   ├── 📁 models/             # Mongoose models
│   │   │   ├── User.ts            # User schema
│   │   │   ├── Product.ts         # Product schema
│   │   │   └── Order.ts           # Order schema
│   │   │
│   │   ├── 📁 middleware/         # Express middleware
│   │   │   └── auth.ts            # JWT authentication
│   │   │
│   │   ├── index.ts               # Express app setup
│   │   └── seed.ts                # Database seeding
│   │
│   ├── 📁 dist/                   # Compiled JS
│   ├── 📄 .env                    # Environment variables
│   ├── 📄 .env.example
│   ├── 📄 tsconfig.json           # TypeScript config
│   ├── 📄 package.json
│   └── 📄 README.md
│
├── 📄 .gitignore
├── 📄 README.md
├── 📄 QUICKSTART.md
└── 📄 ARCHITECTURE.md            # This file
```

## 🔄 API Flow

### 1️⃣ User Registration
```
Frontend (Register.tsx)
    ↓ POST /api/auth/register
Backend (auth.ts)
    ↓ Hash password, Save to DB
MongoDB
    ↓ Return user + token
Frontend
    ↓ Store token in localStorage
```

### 2️⃣ Browse Products
```
Frontend (Home.tsx / Products.tsx)
    ↓ GET /api/products?category=...&search=...
Backend (products.ts)
    ↓ Query MongoDB
MongoDB
    ↓ Return products list
Frontend
    ↓ Display products in grid
```

### 3️⃣ Add to Cart
```
Frontend (ProductCard.tsx)
    ↓ Save to localStorage
    ↓ Update cart count
Frontend (Header.tsx)
    ↓ Display cart badge
```

### 4️⃣ Checkout
```
Frontend (Cart.tsx)
    ↓ POST /api/orders
Backend (orders.ts)
    ↓ Verify auth (JWT middleware)
    ↓ Update product stock
    ↓ Create order in MongoDB
Frontend
    ↓ Clear cart, Redirect to Orders
```

## 🔐 Authentication Flow

```
User Login
    ↓ POST /api/auth/login
Backend
    ↓ Find user
    ↓ Compare password (bcryptjs)
    ↓ Generate JWT token
    ↓ Return token
Frontend
    ↓ Store token: localStorage.token
    ↓ Add to requests: Authorization: Bearer <token>
Protected Routes
    ↓ authMiddleware checks token
    ↓ If valid → Allow access
    ↓ If invalid → Return 401
```

## 📦 Data Models

### User Schema
```typescript
{
  name: string,
  email: string,
  password: string (hashed),
  phone?: string,
  address?: string,
  role: 'user' | 'admin',
  createdAt: Date
}
```

### Product Schema
```typescript
{
  name: string,
  description: string,
  price: number,
  category: string,
  image: string,
  stock: number,
  rating?: number,
  createdAt: Date
}
```

### Order Schema
```typescript
{
  userId: string,
  items: [
    {
      productId: string,
      name: string,
      price: number,
      quantity: number
    }
  ],
  totalAmount: number,
  status: 'pending'|'confirmed'|'shipped'|'delivered'|'cancelled',
  shippingAddress: string,
  phoneNumber: string,
  createdAt: Date
}
```

## 🔐 Role-Based Access

### Public Routes
- `/` - Trang chủ
- `/products` - Danh sách sản phẩm
- `/login` - Đăng nhập
- `/register` - Đăng ký

### User Routes (Authenticated)
- `/cart` - Giỏ hàng
- `/orders` - Đơn hàng của tôi
- POST `/api/orders` - Tạo đơn hàng

### Admin Routes (Authenticated + Admin Role)
- `POST /api/products` - Tạo sản phẩm
- `PUT /api/products/:id` - Cập nhật sản phẩm
- `DELETE /api/products/:id` - Xóa sản phẩm
- `GET /api/orders/admin/all` - Xem tất cả đơn
- `PUT /api/orders/:id` - Cập nhật trạng thái đơn

## 🎯 Tech Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **UI** | React 18, TypeScript | User interface |
| **Styling** | Tailwind CSS | Responsive design |
| **Routing** | React Router v6 | Client-side routing |
| **HTTP Client** | Axios | API requests |
| **Build** | Vite | Frontend bundler |
| **Backend Framework** | Express.js | REST API |
| **Runtime** | Node.js | Server runtime |
| **Database** | MongoDB | Data storage |
| **ODM** | Mongoose | MongoDB model layer |
| **Auth** | JWT + bcryptjs | Authentication |
| **Language** | TypeScript | Type safety |

## 🚀 Deployment Strategy

### Frontend Deployment (Vercel/Netlify)
```
1. Run: npm run build
2. Upload dist/ folder
3. Set API endpoint in env
```

### Backend Deployment (Railway/Heroku)
```
1. Run: npm run build
2. Set MongoDB URI in env
3. Set JWT_SECRET in env
4. Deploy dist/ + node_modules
```

---

**System Architecture Complete! 🏗️**
