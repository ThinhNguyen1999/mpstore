# MPStore - E-commerce Platform

**Một website bán hàng tiện lợi tương tự GS25 với full-stack setup**.

## ✨ Tính Năng Chính

✅ Hiển thị sản phẩm theo danh mục  
✅ Tìm kiếm và lọc sản phẩm  
✅ Giỏ hàng (shopping cart)  
✅ Đơn hàng và theo dõi  
✅ Tài khoản người dùng (đăng ký/đăng nhập)  
✅ Quản lý kho hàng (Admin)  
✅ Responsive design (mobile, tablet, desktop)  

## 🏗️ Kiến Trúc

```
MPStore/
├── frontend/          # React + TypeScript + Tailwind CSS
│   └── src/
│       ├── pages/     # Home, Products, Cart, Orders, Login, Register
│       ├── components/ # Header, Footer, ProductCard, Layout
│       └── services/  # API integration (products, auth, orders)
│
├── backend/           # Node.js + Express + MongoDB
│   └── src/
│       ├── routes/    # auth, products, orders, cart
│       ├── models/    # User, Product, Order
│       ├── middleware/ # Authentication
│       └── seed.ts    # Database seeding
│
└── README.md
```

## 🚀 Bắt Đầu

### 1️⃣ Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

✅ Backend chạy trên: `http://localhost:5000`

### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend chạy trên: `http://localhost:5173`

## 📝 Thông Tin Tài Khoản Test

| Loại | Email | Mật khẩu |
|------|-------|----------|
| Admin | admin@mpstore.com | admin123 |
| User | user@mpstore.com | user123 |

## 💾 Database

Sử dụng **MongoDB** (local):

```
mongodb://localhost:27017/mpstore
```

Để sử dụng MongoDB Atlas, cập nhật `MONGODB_URI` trong `.env`.

## 📚 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

### Backend
- **Node.js + Express** - Server framework
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **TypeScript** - Type safety

## 🎨 Giao Diện (UI)

Thiết kế dựa trên **GS25** với:
- Header với logo và menu
- Search bar để tìm kiếm sản phẩm
- Product grid với hình ảnh, giá, stock
- Danh mục (category filter)
- Giỏ hàng sidebar
- Footer với thông tin liên hệ

## 📦 Sản phẩm Mẫu

Database được seed với các sản phẩm test:
- Đồ uống (Cà phê, Trà sữa, Nước)
- Cơm, Bánh mì
- Snack, Bánh
- Hàng tiêu dùng

## 🔐 Bảo mật

- JWT token authentication
- Password hashing với bcryptjs
- Role-based access (Admin/User)
- Protected routes

## 📱 Responsive

- Mobile-first design
- Tablet-friendly
- Desktop optimized
- Hamburger menu trên mobile

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
```

### Backend (Heroku/Railway)
```bash
npm run build
npm start
```

## 📞 Hỗ Trợ

Có gì thắc mắc? Liên hệ:
- Email: support@mpstore.com
- Hotline: 0123 456 789

## 📄 License

MIT License - Tự do sử dụng và modify
