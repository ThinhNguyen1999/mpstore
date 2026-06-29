import type { Product } from './productService';

// This frontend build is intended as a standalone UI demo.
export const isDemoMode = true;

export const demoProducts: Product[] = [
  { _id: 'demo-1', name: 'Bánh tươi chà bông Kinh Đô', description: 'Bánh mì tươi mềm mịn, nhân chà bông thơm ngon', price: 12000, category: 'Bánh kẹo', image: './products/BanhTuoiChaBong_KinhDo.jpg', stock: 45 },
  { _id: 'demo-2', name: 'Bánh tươi socola Kinh Đô', description: 'Bánh mì tươi mềm mịn với nhân socola', price: 12000, category: 'Bánh kẹo', image: './products/BanhTuoiSocola_KinhDo.jpg', stock: 40 },
  { _id: 'demo-3', name: 'Bánh tươi vị bơ Kinh Đô', description: 'Bánh mì tươi mềm thơm với nhân bơ', price: 12000, category: 'Bánh kẹo', image: './products/BanhTuoiViBo_KinhDo.jpg', stock: 38 },
  { _id: 'demo-4', name: 'Bánh tươi vị nho Kinh Đô', description: 'Bánh mì tươi mềm mịn với nhân nho', price: 12000, category: 'Bánh kẹo', image: './products/BanhTuoiViNho_KinhDo.jpg', stock: 35 },
  { _id: 'demo-5', name: 'Khoai tây Slide', description: 'Snack khoai tây lát giòn, tiện lợi', price: 22000, category: 'Bánh kẹo', image: './products/KhoaiTay_Slide.jpg', stock: 50 },
  { _id: 'demo-6', name: 'Bánh Oreo nguyên vị', description: 'Bánh quy socola kẹp kem vani nguyên bản', price: 18000, category: 'Bánh kẹo', image: './products/Oreon_NguyenVi.jpg', stock: 60 },
  { _id: 'demo-7', name: 'Bánh Oreo Mini', description: 'Bánh quy Oreo cỡ nhỏ tiện lợi', price: 15000, category: 'Bánh kẹo', image: './products/Oreo_Mini.jpg', stock: 55 },
  { _id: 'demo-8', name: 'Sữa chua uống Probi', description: 'Sữa chua uống bổ sung lợi khuẩn', price: 28000, category: 'Sữa và đồ uống', image: './products/SuaChuaUong_Probi.jpg', stock: 40 },
  { _id: 'demo-9', name: 'Sữa chua uống Yakult', description: 'Sữa uống lên men Yakult', price: 26000, category: 'Sữa và đồ uống', image: './products/SuaChuaUong_Yakult.jpg', stock: 45 },
  { _id: 'demo-10', name: 'Sữa chua Vinamilk có đường', description: 'Sữa chua ăn Vinamilk vị truyền thống', price: 32000, category: 'Sữa và đồ uống', image: './products/SuaChua_Vinamilk_CoDuong.jpg', stock: 48 },
  { _id: 'demo-11', name: 'Sữa chua Vinamilk ít đường', description: 'Sữa chua ăn ít đường, vị thanh nhẹ', price: 32000, category: 'Sữa và đồ uống', image: './products/SuaChua_Vinamilk_ItDuong.jpg', stock: 42 },
  { _id: 'demo-12', name: 'Sữa chua Vinamilk không đường', description: 'Sữa chua ăn không đường', price: 32000, category: 'Sữa và đồ uống', image: './products/SuaChua_Vinamilk_KhongDuong.jpg', stock: 36 },
  { _id: 'demo-13', name: 'Sữa chua Vinamilk nha đam', description: 'Sữa chua ăn kết hợp nha đam thanh mát', price: 34000, category: 'Sữa và đồ uống', image: './products/SuaChua_Vinamilk_NhaDam.jpg', stock: 39 },
  { _id: 'demo-14', name: 'Sữa tắm serum Dove', description: 'Sữa tắm dưỡng da với tinh chất serum', price: 145000, category: 'Chăm sóc cá nhân', image: './products/SuaTam_SerumDove.jpg', stock: 20 },
  { _id: 'demo-15', name: 'Tinh dầu bưởi Sunsilk', description: 'Sản phẩm dưỡng tóc chiết xuất bưởi', price: 98000, category: 'Chăm sóc cá nhân', image: './products/TinhDauBuoi_Sunsilk.jpg', stock: 24 },
  { _id: 'demo-16', name: 'Tã dán Caryn L40', description: 'Tã dán người lớn Caryn gói 40 miếng', price: 285000, category: 'Chăm sóc người lớn', image: './products/TaDan_Caryn_Lx40.jpg', stock: 15 },
  { _id: 'demo-17', name: 'Tấm đệm lót Caryn 20 miếng', description: 'Tấm đệm lót siêu thấm Caryn', price: 135000, category: 'Chăm sóc người lớn', image: './products/TamDemLot_Caryn_x20.jpg', stock: 18 },
  { _id: 'demo-18', name: 'Thuốc lá White Horse', description: 'Sản phẩm chỉ dành cho người từ 18 tuổi', price: 32000, category: 'Thuốc lá', image: './products/ThuocLa_NguaLon.jpg', stock: 30 },
  { _id: 'demo-19', name: 'Thuốc lá Prince', description: 'Sản phẩm chỉ dành cho người từ 18 tuổi', price: 35000, category: 'Thuốc lá', image: './products/ThuocLa_Prince.jpg', stock: 30 }
];
