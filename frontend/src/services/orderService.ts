import api from './api';
import { isDemoMode } from './demoData';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  items: CartItem[];
  shippingAddress: string;
  phoneNumber: string;
}

export const orderService = {
  createOrder: async (order: Order) => {
    if (isDemoMode) {
      const orders = JSON.parse(localStorage.getItem('demoOrders') || '[]');
      const createdOrder = {
        ...order,
        _id: `demo-${Date.now()}`,
        totalAmount: order.items.reduce((total, item) => total + item.price * item.quantity, 0),
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      orders.unshift(createdOrder);
      localStorage.setItem('demoOrders', JSON.stringify(orders));
      return { message: 'Order created', order: createdOrder };
    }

    const response = await api.post('/orders', order);
    return response.data;
  },

  getUserOrders: async () => {
    if (isDemoMode) {
      return { orders: JSON.parse(localStorage.getItem('demoOrders') || '[]') };
    }

    const response = await api.get('/orders');
    return response.data;
  }
};
