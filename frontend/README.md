# 🎨 MPStore Frontend

React + TypeScript frontend cho MPStore e-commerce platform.

## 🚀 Bắt Đầu Nhanh

### Cài đặt

```bash
npm install
```

### Chạy Development Server

```bash
npm run dev
```

Frontend chạy trên: `http://localhost:5173`

### Build Production

```bash
npm run build
```

## 📚 Tính Năng

- 🏠 Trang chủ với danh mục sản phẩm
- 🔍 Tìm kiếm và lọc sản phẩm
- 🛒 Giỏ hàng (local storage)
- 📦 Quản lý đơn hàng
- 👤 Đăng nhập/Đăng ký
- 📱 Responsive design

## 🏗️ Cấu Trúc Thư Mục

```
frontend/
├── src/
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles
│   ├── pages/               # Page components
│   ├── components/          # Reusable components
│   └── services/            # API services
├── public/                  # Static assets
├── index.html
├── package.json
└── vite.config.ts
```

## 📄 Pages

- `/` - Trang chủ
- `/products` - Danh sách sản phẩm
- `/cart` - Giỏ hàng
- `/orders` - Đơn hàng
- `/login` - Đăng nhập
- `/register` - Đăng ký

## 🎨 Styling

Sử dụng **Tailwind CSS** cho styling. Cấu hình trong `tailwind.config.js`.

## 🔗 API Integration

Frontend kết nối với backend thông qua `/api` proxy (xem `vite.config.ts`).

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

## 💾 Local Storage

- `token` - JWT authentication token
- `user` - Current user info
- `cart` - Shopping cart items
- `cartCount` - Number of items in cart

## 🧪 Test Accounts

```
Email: user@mpstore.com
Password: user123

Email: admin@mpstore.com
Password: admin123
```

## 📦 Dependencies

- React 18
- React Router DOM 6
- Axios
- Tailwind CSS
- Vite

## 🚀 Production Build

```bash
npm run build
npm run preview
```
