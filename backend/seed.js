import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

const sampleProducts = [
  {
    title: 'AuraSound Pro Wireless Headphones',
    description: 'Immersive spatial audio with Active Noise Cancellation, 40-hour battery life, and ultra-soft memory foam earcups.',
    price: 249.99,
    category: 'Audio',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    rating: 4.9,
    numReviews: 84,
    badge: 'Best Seller'
  },
  {
    title: 'Chronos Ultra Smartwatch Series X',
    description: 'Titanium casing with AMOLED display, ECG monitoring, dual-frequency GPS, and 100m water resistance.',
    price: 329.50,
    category: 'Wearables',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    rating: 4.8,
    numReviews: 62,
    badge: 'New Arrival'
  },
  {
    title: 'Lumina Craft Ergonomic Desk Lamp',
    description: 'Touch-sensitive LED desk light with wireless smartphone charging pad and customizable color temperature spectrum.',
    price: 79.99,
    category: 'Home & Living',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80',
    rating: 4.7,
    numReviews: 45,
    badge: 'Hot'
  },
  {
    title: 'Vortex Mechanical Gaming Keyboard',
    description: 'Hot-swappable linear mechanical switches with customizable per-key RGB backlighting and aluminum body frame.',
    price: 139.00,
    category: 'Electronics',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
    rating: 4.9,
    numReviews: 110,
    badge: 'Top Rated'
  },
  {
    title: 'Pulse Studio Wireless Earbuds',
    description: 'Compact wireless earbuds with deep bass response, IPX7 water resistance, and fast USB-C charging case.',
    price: 89.99,
    category: 'Audio',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80',
    rating: 4.6,
    numReviews: 38,
    badge: 'Sale'
  },
  {
    title: 'Zenith Canvas Backpack & Tech Organizer',
    description: 'Water-resistant vintage canvas laptop backpack with dedicated TSA-friendly compartments and anti-theft pocket.',
    price: 64.99,
    category: 'Accessories',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
    rating: 4.8,
    numReviews: 53,
    badge: 'Trending'
  },
  {
    title: 'Precision Pro Wireless Ergonomic Mouse',
    description: 'Dual Bluetooth & 2.4GHz wireless mouse with hyper-fast scroll wheel and ergonomic thumb rest.',
    price: 49.99,
    category: 'Electronics',
    stock: 4, // low stock test
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
    rating: 4.5,
    numReviews: 29,
    badge: 'Low Stock'
  },
  {
    title: 'HydroFlow Thermal Steel Water Bottle',
    description: 'Double-wall vacuum insulated stainless steel bottle keeping drinks cold for 24 hrs or hot for 12 hrs.',
    price: 34.50,
    category: 'Home & Living',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
    rating: 4.9,
    numReviews: 76,
    badge: 'Eco Friendly'
  }
];

export const seedDatabase = async () => {
  try {
    const productCount = await Product.countDocuments();
    if (productCount > 0) {
      console.log('[Seed] Database already seeded. Skipping initial product creation.');
      return;
    }

    console.log('[Seed] Seeding database with initial store data...');

    // Clear existing
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});

    // Seed Demo Users
    const adminUser = new User({
      name: 'System Admin',
      email: 'admin@store.com',
      password: 'admin123',
      role: 'admin'
    });
    await adminUser.save();

    const normalUser = new User({
      name: 'Alex Johnson',
      email: 'user@store.com',
      password: 'user123',
      role: 'user'
    });
    await normalUser.save();

    // Seed Products
    const createdProducts = await Product.insertMany(sampleProducts);

    // Seed Sample Order
    const sampleOrder = new Order({
      user: normalUser._id,
      items: [
        {
          product: createdProducts[0]._id,
          title: createdProducts[0].title,
          price: createdProducts[0].price,
          quantity: 1,
          image: createdProducts[0].image
        },
        {
          product: createdProducts[2]._id,
          title: createdProducts[2].title,
          price: createdProducts[2].price,
          quantity: 2,
          image: createdProducts[2].image
        }
      ],
      totalAmount: createdProducts[0].price + createdProducts[2].price * 2,
      shippingAddress: {
        fullName: 'Alex Johnson',
        address: '742 Evergreen Terrace',
        city: 'Springfield',
        postalCode: '97477',
        country: 'United States',
        phone: '+1 (555) 019-2834'
      },
      paymentMethod: 'Credit Card',
      isPaid: true,
      trackingNumber: 'TRK-98412048',
      status: 'Shipped',
      statusHistory: [
        { status: 'Order Placed', note: 'Order placed by customer.', timestamp: new Date(Date.now() - 86400000 * 2) },
        { status: 'Processing', note: 'Inventory verified and package packed.', timestamp: new Date(Date.now() - 86400000 * 1.5) },
        { status: 'Shipped', note: 'Package handed over to carrier (FedEx Priority).', timestamp: new Date(Date.now() - 86400000 * 0.5) }
      ]
    });
    await sampleOrder.save();

    console.log('✅ [Seed] Database successfully seeded!');
    console.log('------------------------------------------------');
    console.log('Demo Credentials:');
    console.log('👑 Admin:    admin@store.com / admin123');
    console.log('👤 Customer: user@store.com / user123');
    console.log('------------------------------------------------');
  } catch (error) {
    console.error('❌ [Seed] Error seeding database:', error);
  }
};
