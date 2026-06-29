import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-brown text-white mt-16 border-t-4 border-brand-gold">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="./products/LogoMP.jpg" alt="Logo MPStore" className="h-14 w-14 rounded-full object-cover" />
              <h3 className="text-xl font-bold">MPStore</h3>
            </div>
            <p className="text-brand-sand">
              Cửa hàng tiện lợi trực tuyến - Mua hàng dễ dàng, giao hàng nhanh chóng.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Hỗ trợ khách hàng</h4>
            <ul className="text-brand-sand space-y-2">
              <li><a href="mailto:support@mpstore.com">Email: support@mpstore.com</a></li>
              <li><a href="tel:0123456789">Hotline: 0123 456 789</a></li>
              <li>Giờ hỗ trợ: 8:00 - 22:00 hàng ngày</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Thông tin</h4>
            <ul className="text-brand-sand space-y-2">
              <li><Link to="/">Trang chủ</Link></li>
              <li><Link to="/products">Sản phẩm</Link></li>
              <li><Link to="/about">Về chúng tôi</Link></li>
              <li><Link to="/contact">Liên hệ</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-taupe pt-6 text-center text-brand-sand">
          <p>&copy; 2026 MPStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
