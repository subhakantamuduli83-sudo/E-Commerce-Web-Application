import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Generate unique tracking number helper
const generateTrackingNumber = () => {
  const randomDigits = Math.floor(10000000 + Math.random() * 90000000);
  return `TRK-${randomDigits}`;
};

// Create a new order
router.post('/', verifyToken, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item.' });
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.address || !shippingAddress.city) {
      return res.status(400).json({ message: 'Valid shipping address is required.' });
    }

    let totalAmount = 0;
    const validatedItems = [];

    // Verify stock and calculate total amount safely from DB prices
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.title || item.product} not found.` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for "${product.title}". Only ${product.stock} left.`
        });
      }

      // Decrement product stock
      product.stock -= item.quantity;
      await product.save();

      totalAmount += product.price * item.quantity;

      validatedItems.push({
        product: product._id,
        title: product.title,
        price: product.price,
        quantity: item.quantity,
        image: product.image
      });
    }

    const trackingNumber = generateTrackingNumber();

    const order = new Order({
      user: req.user._id,
      items: validatedItems,
      totalAmount,
      shippingAddress,
      paymentMethod: paymentMethod || 'Credit Card',
      trackingNumber,
      status: 'Processing',
      statusHistory: [
        {
          status: 'Order Placed',
          note: 'Order successfully created and payment confirmed.',
          timestamp: new Date()
        },
        {
          status: 'Processing',
          note: 'Item is being verified and prepared for packing.',
          timestamp: new Date()
        }
      ]
    });

    await order.save();

    res.status(201).json({
      message: 'Order placed successfully!',
      order
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
});

// Fetch user's orders
router.get('/my-orders', verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
});

// Track order by tracking number or order ID
router.get('/track/:query', async (req, res) => {
  try {
    const { query } = req.params;
    let order;

    // Check if query is a tracking number or mongo ID
    if (query.startsWith('TRK-')) {
      order = await Order.findOne({ trackingNumber: query }).populate('user', 'name email');
    } else {
      order = await Order.findById(query).populate('user', 'name email');
    }

    if (!order) {
      return res.status(404).json({ message: 'Order not found with provided tracking code.' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error tracking order', error: error.message });
  }
});

// Admin: Fetch all customer orders
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching all orders', error: error.message });
  }
});

// Admin: Update order status
router.patch('/:id/status', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { status, note } = req.body;

    const validStatuses = ['Pending', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: `Invalid status. Allowed values: ${validStatuses.join(', ')}` });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    order.status = status;
    order.statusHistory.push({
      status,
      note: note || `Order status updated to ${status}`,
      timestamp: new Date()
    });

    await order.save();
    res.json({ message: `Order status updated to ${status}`, order });
  } catch (error) {
    res.status(500).json({ message: 'Error updating order status', error: error.message });
  }
});

export default router;
