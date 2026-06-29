import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { authService } from '../services/authService';
import { orderService } from '../services/orderService';

interface Order {
  _id: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: any[];
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getUserOrders();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap: any = {
      'pending': { label: 'Đang xử lý', color: 'yellow' },
      'confirmed': { label: 'Đã xác nhận', color: 'blue' },
      'shipped': { label: 'Đang giao', color: 'purple' },
      'delivered': { label: 'Đã giao', color: 'green' },
      'cancelled': { label: 'Đã hủy', color: 'red' }
    };

    const info = statusMap[status] || statusMap['pending'];
    const colorClasses: any = {
      'yellow': 'bg-yellow-100 text-yellow-800',
      'blue': 'bg-brand-cream text-brand-taupe',
      'purple': 'bg-purple-100 text-purple-800',
      'green': 'bg-green-100 text-green-800',
      'red': 'bg-red-100 text-red-800'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colorClasses[info.color]}`}>
        {info.label}
      </span>
    );
  };

  if (!user) return null;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">📦 Đơn hàng của tôi</h1>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">⏳ Đang tải...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 mb-4">Bạn chưa có đơn hàng nào</p>
            <button
              onClick={() => navigate('/products')}
              className="btn btn-primary"
            >
              🛍️ Mua sắm ngay
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="bg-brand-paper border border-brand-sand rounded-2xl shadow-warm p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold">Đơn hàng #{order._id.slice(-8)}</h3>
                    <p className="text-gray-600 text-sm">
                      {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  {getStatusBadge(order.status)}
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Sản phẩm:</h4>
                  <div className="space-y-2 ml-4">
                    {order.items.map((item: any, idx: number) => (
                      <p key={idx} className="text-sm text-gray-700">
                        • {item.name} x{item.quantity} = {(item.price * item.quantity).toLocaleString('vi-VN')}₫
                      </p>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4 flex justify-between items-center">
                  <span className="text-lg font-bold">
                    Tổng tiền: {order.totalAmount.toLocaleString('vi-VN')}₫
                  </span>
                  <button
                    onClick={() => navigate(`/order/${order._id}`)}
                    className="btn btn-primary text-sm"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
