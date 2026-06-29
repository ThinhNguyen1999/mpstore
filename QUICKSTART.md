# 🚀 MPStore - Quick Start Guide

## 📋 Yêu Cầu Trước

- **Node.js** v16+ và **npm**
- **MongoDB** (local hoặc Atlas)

## 🎯 Bước 1: Chuẩn Bị MongoDB

### Option A: Local MongoDB
```bash
# Windows - Chạy MongoDB
# Đảm bảo MongoDB đang chạy trên port 27017
mongod
```

### Option B: MongoDB Atlas (Cloud)
1. Đến https://www.mongodb.com/cloud/atlas
2. Tạo tài khoản và cluster
3. Lấy connection string
4. Cập nhật `MONGODB_URI` trong `.env` backend

## 🏁 Bước 2: Khởi Động Backend

### Terminal 1: Backend
```bash
cd backend
npm install
npm run seed          # ← Tạo dữ liệu mẫu
npm run dev
```

✅ **Backend sẽ chạy trên:** `http://localhost:5000`

## 🎨 Bước 3: Khởi Động Frontend

### Terminal 2: Frontend
```bash
cd frontend
npm install
npm run dev
```

✅ **Frontend sẽ chạy trên:** `http://localhost:5173`

## 🧪 Bước 4: Test Website

Mở browser và truy cập: **http://localhost:5173**

### Tài Khoản Test

```
👤 User Account:
   Email: user@mpstore.com
   Password: user123

👨‍💼 Admin Account:
   Email: admin@mpstore.com
   Password: admin123
```

## 📱 Tính Năng Có Sẵn

- ✅ Xem sản phẩm theo danh mục
- ✅ Tìm kiếm sản phẩm
- ✅ Thêm vào giỏ hàng
- ✅ Checkout đơn hàng
- ✅ Xem đơn hàng
- ✅ Đăng ký/Đăng nhập tài khoản

## 🛠️ Các Command Hữu Ích

### Backend
```bash
npm run dev      # Start dev server
npm run build    # Build TypeScript
npm run seed     # Seed database
npm start        # Run production
```

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🐛 Troubleshooting

### ❌ MongoDB Connection Error
- Đảm bảo MongoDB đang chạy
- Kiểm tra `MONGODB_URI` trong `.env`

### ❌ Port Already in Use
```bash
# Tìm process dùng port
# Windows
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F
```

### ❌ npm install fails
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Cấu Trúc Thư Mục

```
MPStore/
├── backend/          # API Server
│   ├── src/
│   │   ├── index.ts     # Main app
│   │   ├── seed.ts      # Seed script
│   │   ├── models/      # DB models
│   │   ├── routes/      # API routes
│   │   └── middleware/  # Auth middleware
│   └── .env
│
├── frontend/         # React App
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # UI components
│   │   └── services/    # API client
│   └── index.html
│
└── README.md
```

## 🎓 Các Trang Chính

| Trang | URL | Mô tả |
|-------|-----|-------|
| Trang chủ | `/` | Danh mục sản phẩm |
| Sản phẩm | `/products` | Danh sách với filter |
| Giỏ hàng | `/cart` | Xem giỏ hàng |
| Đơn hàng | `/orders` | Lịch sử đơn hàng |
| Đăng nhập | `/login` | Đăng nhập tài khoản |
| Đăng ký | `/register` | Tạo tài khoản mới |

## 💡 Tips

- **Giỏ hàng** được lưu trong browser (localStorage)
- **Tài khoản** được lưu qua JWT token
- **Dữ liệu sản phẩm** trong MongoDB
- Mỗi sản phẩm có **giới hạn stock**

## 🚀 Deploy

### Frontend (Vercel)
```bash
npm run build
# Upload to Vercel
```

### Backend (Railway/Heroku)
```bash
npm run build
npm start
```

## 📞 Cần Giúp?

- Xem README.md trong backend/ hoặc frontend/
- Kiểm tra API docs trong backend/README.md

---

**Enjoy! 🎉 MPStore là sẵn sàng sử dụng!**
