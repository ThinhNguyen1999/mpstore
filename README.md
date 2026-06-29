# MPStore - Convenience Store E-commerce Platform

Một nền tảng thương mại điện tử để bán hàng tiện lợi, tương tự như GS25.

## 📋 Tính Năng

- ✅ Hiển thị sản phẩm theo danh mục
- ✅ Giỏ hàng và thanh toán
- ✅ Tài khoản người dùng (đăng ký, đăng nhập)
- ✅ Tìm kiếm sản phẩm
- ✅ Quản lý kho hàng (Admin)
- ✅ Quản lý đơn hàng

## 🏗️ Cấu Trúc Project

```
MPStore/
├── frontend/          # React application
├── backend/           # Node.js/Express API
├── README.md
└── .gitignore
```

## 🚀 Bắt Đầu

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend chạy trên: `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend chạy trên: `http://localhost:5173`

## 📚 Công Nghệ

- **Frontend**: React, TypeScript, Axios, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB, JWT Authentication
- **Database**: MongoDB

## 📝 Biến Môi Trường

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mpstore
JWT_SECRET=your_secret_key
NODE_ENV=development
```

## 👤 Tài Khoản Test

- Tài khoản Admin: admin@mpstore.com / admin123
- Tài khoản User: user@mpstore.com / user123
