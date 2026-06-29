import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const cartCount = localStorage.getItem('cartCount') || '0';

  return (
    <header className="bg-brand-paper/95 text-brand-brown border-b border-brand-sand shadow-sm sticky top-0 z-50 backdrop-blur">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 font-bold">
          <img src="./products/LogoMP.jpg" alt="Logo MPStore" className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-sand" />
          <span className="text-xl md:text-2xl tracking-tight">MPStore</span>
        </Link>

        <nav className="hidden md:flex gap-7 items-center font-medium">
          <Link to="/" className="hover:text-brand-gold transition-colors">Trang chủ</Link>
          <Link to="/products" className="hover:text-brand-gold transition-colors">Sản phẩm</Link>
          
          {user ? (
            <>
              <Link to="/cart" className="hover:text-brand-gold transition-colors relative">
                🛒 Giỏ hàng
                {cartCount !== '0' && (
                  <span className="absolute -top-3 -right-3 bg-brand-gold text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link to="/orders" className="hover:text-brand-gold transition-colors">Đơn hàng</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="bg-red-600 px-3 py-1 rounded hover:bg-red-700">Admin</Link>
              )}
              <button onClick={handleLogout} className="border border-brand-taupe px-4 py-2 rounded-full hover:bg-brand-cream transition-colors">
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-brand-gold transition-colors">Đăng nhập</Link>
              <Link to="/register" className="bg-brand-gold text-white px-5 py-2 rounded-full hover:bg-brand-taupe transition-colors">Đăng ký</Link>
            </>
          )}
        </nav>

        <button 
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-brand-paper border-t border-brand-sand px-6 py-4 flex flex-col gap-3 font-medium">
          <Link to="/" className="hover:text-brand-gold">Trang chủ</Link>
          <Link to="/products" className="hover:text-brand-gold">Sản phẩm</Link>
          {user ? (
            <>
              <Link to="/cart" className="hover:text-brand-gold">🛒 Giỏ hàng</Link>
              <Link to="/orders" className="hover:text-brand-gold">Đơn hàng</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="bg-red-600 px-2 py-1 rounded">Admin</Link>
              )}
              <button onClick={handleLogout} className="bg-red-600 px-2 py-1 rounded text-left">
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-brand-gold">Đăng nhập</Link>
              <Link to="/register" className="bg-brand-gold text-white px-3 py-2 rounded-lg">Đăng ký</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
