# 📦 MPStore Backend

Node.js/Express API Server cho MPStore e-commerce platform.

## 🚀 Bắt Đầu Nhanh

### Cài đặt

```bash
npm install
```

### Biến môi trường

Tạo file `.env` (copy từ `.env.example`):

```bash
cp .env.example .env
```

Sửa `.env` theo cài đặt của bạn:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mpstore
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Seed Database (Dữ liệu mẫu)

```bash
npm run seed
```

### Chạy Development Server

```bash
npm run dev
```

Server chạy trên: `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký tài khoản
- `POST /api/auth/login` - Đăng nhập

### Products
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products/:id` - Lấy chi tiết sản phẩm
- `GET /api/products/categories/list` - Lấy danh sách danh mục
- `POST /api/products` - Tạo sản phẩm (Admin)
- `PUT /api/products/:id` - Cập nhật sản phẩm (Admin)
- `DELETE /api/products/:id` - Xóa sản phẩm (Admin)

### Orders
- `POST /api/orders` - Tạo đơn hàng
- `GET /api/orders` - Lấy đơn hàng của người dùng
- `GET /api/orders/admin/all` - Lấy tất cả đơn hàng (Admin)
- `PUT /api/orders/:id` - Cập nhật trạng thái đơn hàng (Admin)

## 🏗️ Cấu Trúc Thư Mục

```
backend/
├── src/
│   ├── index.ts          # Entry point
│   ├── seed.ts           # Seed database
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── controllers/      # Route handlers
│   └── middleware/       # Express middleware
├── dist/                 # Compiled JS
├── package.json
└── tsconfig.json
```

## 💾 Database

Mặc định sử dụng MongoDB local. Để sử dụng MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mpstore
```

## 🔒 Authentication

API sử dụng JWT tokens. Thêm token vào header:

```
Authorization: Bearer <token>
```

## 📝 Lưu ý

- Chỉ Admin có thể quản lý sản phẩm và đơn hàng
- Mỗi sản phẩm giới hạn bởi stock
- Đơn hàng tự động giảm stock khi tạo đơn
