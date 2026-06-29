import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { authService } from '../services/authService';
import { orderService } from '../services/orderService';

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [shippingAddress, setShippingAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemove(productId);
      return;
    }

    const updated = cart.map(item =>
      item.productId === productId ? { ...item, quantity } : item
    );
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const handleRemove = (productId: string) => {
    const updated = cart.filter(item => item.productId !== productId);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    localStorage.setItem('cartCount', String(updated.length));
  };

  const handleCheckout = async () => {
    if (!shippingAddress || !phoneNumber) {
      alert('❌ Vui lòng nhập địa chỉ giao hàng và số điện thoại');
      return;
    }

    setLoading(true);
    try {
      await orderService.createOrder({
        items: cart,
        shippingAddress,
        phoneNumber
      });

      alert('✅ Đặt hàng thành công!');
      localStorage.removeItem('cart');
      localStorage.setItem('cartCount', '0');
      navigate('/orders');
    } catch (error: any) {
      alert('❌ ' + (error.response?.data?.message || 'Lỗi đặt hàng'));
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">🛒 Giỏ hàng</h1>

        {cart.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 mb-4">Giỏ hàng của bạn trống</p>
            <button
              onClick={() => navigate('/products')}
              className="btn btn-primary"
            >
              ← Tiếp tục mua sắm
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-brand-paper border border-brand-sand rounded-2xl shadow-warm overflow-hidden">
                {cart.map((item) => (
                  <div key={item.productId} className="flex gap-4 p-4 border-b hover:bg-gray-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/80';
                      }}
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-brand-gold font-bold">
                        {item.price.toLocaleString('vi-VN')}₫
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleUpdateQuantity(item.productId, parseInt(e.target.value) || 1)}
                        className="w-12 text-center border rounded"
                      />
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-bold">
                        {(item.price * item.quantity).toLocaleString('vi-VN')}₫
                      </p>
                      <button
                        onClick={() => handleRemove(item.productId)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Checkout */}
            <div className="lg:col-span-1">
              <div className="bg-brand-paper border border-brand-sand rounded-2xl shadow-warm p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-4">Thanh toán</h2>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">Địa chỉ giao hàng</label>
                  <textarea
                    className="w-full px-4 py-2 border border-brand-sand bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    rows={3}
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Nhập địa chỉ giao hàng..."
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">Số điện thoại</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-brand-sand bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Nhập số điện thoại..."
                  />
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between mb-2">
                    <span>Số sản phẩm:</span>
                    <span className="font-semibold">{cart.length}</span>
                  </div>
                  <div className="flex justify-between mb-4 text-2xl font-bold">
                    <span>Tổng:</span>
                    <span className="text-brand-gold">{total.toLocaleString('vi-VN')}₫</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full btn btn-primary"
                >
                  {loading ? '⏳ Đang xử lý...' : '✓ Đặt hàng'}
                </button>

                <button
                  onClick={() => navigate('/products')}
                  className="w-full btn btn-secondary mt-2"
                >
                  ← Tiếp tục mua sắm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
