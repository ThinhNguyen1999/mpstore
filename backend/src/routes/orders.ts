import express, { Router, Request, Response } from 'express';
import Order from '../models/Order';
import Product from '../models/Product';
import { authMiddleware, adminMiddleware } from '../middleware/auth';

const router: Router = express.Router();

// Create order
router.post('/', authMiddleware, async (req: Request, res: Response) => {
  try {
    const { items, shippingAddress, phoneNumber } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let totalAmount = 0;
    const validItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }

      totalAmount += product.price * item.quantity;
      validItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });

      // Update product stock
      product.stock -= item.quantity;
      await product.save();
    }

    const order = new Order({
      userId: req.user.id,
      items: validItems,
      totalAmount,
      shippingAddress,
      phoneNumber
    });

    await order.save();

    res.status(201).json({
      message: 'Order created successfully',
      order
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Get user orders
router.get('/', authMiddleware, async (req: Request, res: Response) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Get all orders (admin)
router.get('/admin/all', authMiddleware, adminMiddleware, async (req: Request, res: Response) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status (admin)
router.put('/:id', authMiddleware, adminMiddleware, async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ message: 'Order updated', order });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
