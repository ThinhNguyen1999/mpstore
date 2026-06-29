import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User';
import Product from './models/Product';

dotenv.config();

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mpstore';
    await mongoose.connect(mongoUri);

    console.log('🧹 Clearing database...');
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create sample users
    console.log('👥 Creating sample users...');
    const users = await Promise.all([
      User.create({
        name: 'Admin User',
        email: 'admin@mpstore.com',
        password: 'admin123',
        role: 'admin'
      }),
      User.create({
        name: 'Regular User',
        email: 'user@mpstore.com',
        password: 'user123',
        role: 'user',
        phone: '0123456789',
        address: '123 Nguyen Hue, HCMC'
      })
    ]);

    // Create sample products
    console.log('📦 Creating sample products...');
    const products = await Product.insertMany([
      // Drinks
      {
        name: 'Cà Phê Sữa 100ml',
        description: 'Cà phê sữa tươi, mềm mại và thơm ngon',
        price: 12000,
        category: 'Đồ uống',
        image: 'https://via.placeholder.com/200?text=Cà+Phê+Sữa',
        stock: 50
      },
      {
        name: 'Trà Sữa Thái Xanh 250ml',
        description: 'Trà sữa Thái xanh với vị ngọt nhẹ',
        price: 25000,
        category: 'Đồ uống',
        image: 'https://via.placeholder.com/200?text=Trà+Sữa+Thái',
        stock: 40
      },
      {
        name: 'Nước Cam Tươi 300ml',
        description: 'Nước cam tươi nguyên chất',
        price: 15000,
        category: 'Đồ uống',
        image: 'https://via.placeholder.com/200?text=Nước+Cam',
        stock: 35
      },
      // Food
      {
        name: 'Cơm Tấm GS25',
        description: 'Cơm tấm nướng với thịt heo ba chỉ',
        price: 45000,
        category: 'Cơm',
        image: 'https://via.placeholder.com/200?text=Cơm+Tấm',
        stock: 30
      },
      {
        name: 'Bánh Mì Thập Cẩm',
        description: 'Bánh mì giòn với nhiều loại nhân',
        price: 18000,
        category: 'Bánh mì',
        image: 'https://via.placeholder.com/200?text=Bánh+Mì',
        stock: 60
      },
      {
        name: 'Xôi Gà 250g',
        description: 'Xôi vàng với gà luộc tươi ngon',
        price: 22000,
        category: 'Cơm',
        image: 'https://via.placeholder.com/200?text=Xôi+Gà',
        stock: 25
      },
      // Snacks
      {
        name: 'Bánh Tây Hà Nội 150g',
        description: 'Bánh tây phô mai ngon tuyệt',
        price: 28000,
        category: 'Bánh',
        image: 'https://via.placeholder.com/200?text=Bánh+Tây',
        stock: 40
      },
      {
        name: 'Khoai Tây Chiên BBQ',
        description: 'Snack khoai tây chiên vị BBQ ngon',
        price: 15000,
        category: 'Snack',
        image: 'https://via.placeholder.com/200?text=Khoai+Tây',
        stock: 50
      },
      {
        name: 'Chocolate Dark 70%',
        description: 'Socola đen 70% cacao cao cấp',
        price: 35000,
        category: 'Snack',
        image: 'https://via.placeholder.com/200?text=Chocolate',
        stock: 20
      },
      {
        name: 'Hạt Hướng Dương Ớt',
        description: 'Hạt hướng dương vị ớt cay cay',
        price: 12000,
        category: 'Snack',
        image: 'https://via.placeholder.com/200?text=Hạt+Hướng',
        stock: 45
      },
      // Personal Care
      {
        name: 'Kem Đánh Răng 150ml',
        description: 'Kem đánh răng sạch sâu',
        price: 18000,
        category: 'Hàng tiêu dùng',
        image: 'https://via.placeholder.com/200?text=Kem+Đánh+Răng',
        stock: 100
      },
      {
        name: 'Xà Phòng Rửa Mặt',
        description: 'Xà phòng rửa mặt tạo bọt mịn',
        price: 25000,
        category: 'Hàng tiêu dùng',
        image: 'https://via.placeholder.com/200?text=Xà+Phòng',
        stock: 80
      }
    ]);

    console.log('✅ Database seeded successfully!');
    console.log(`📝 Created ${users.length} users and ${products.length} products`);
    console.log('\n🔐 Test accounts:');
    console.log('Admin: admin@mpstore.com / admin123');
    console.log('User: user@mpstore.com / user123');

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
