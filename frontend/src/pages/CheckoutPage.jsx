import React, { useState } from 'react';
import { ShieldCheck, CreditCard, Truck, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const CheckoutPage = ({ onOrderCompleted, onBackToStore, showToast }) => {
  const { cart, cartSubtotal, clearCart } = useCart();
  const { user, token } = useAuth();

  const [formData, setFormData] = useState({
    fullName: user ? user.name : '',
    address: '742 Evergreen Terrace',
    city: 'Springfield',
    postalCode: '97477',
    country: 'United States',
    phone: '+1 (555) 234-5678'
  });

  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [loading, setLoading] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!token) {
      alert('Please sign in or use demo login to place an order.');
      return;
    }

    setLoading(true);

    try {
      const orderItems = cart.map(item => ({
        product: item._id,
        quantity: item.quantity
      }));

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          items: orderItems,
          shippingAddress: formData,
          paymentMethod
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to place order');

      clearCart();
      setCompletedOrder(data.order);
      showToast('Order successfully placed!');
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (completedOrder) {
    return (
      <div style={{ maxWidth: '640px', margin: '3rem auto', padding: '0 1.5rem' }}>
        <div className="glass-panel" style={{ borderRadius: 'var(--radius-lg)', padding: '3rem 2rem', textAlign: 'center' }}>
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto',
            boxShadow: '0 0 25px rgba(16, 185, 129, 0.4)'
          }}>
            <CheckCircle2 size={40} color="#ffffff" />
          </div>

          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Order Confirmed!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Thank you for your purchase. Your order has been registered and is being prepared for dispatch.
          </p>

          <div style={{
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px dashed var(--border-highlight)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            marginBottom: '2rem'
          }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Unique Tracking Code</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-cyan)', letterSpacing: '0.05em', margin: '0.25rem 0' }}>
              {completedOrder.trackingNumber}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>Use this tracking code anytime to check package transit updates.</div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button
              onClick={() => onOrderCompleted(completedOrder.trackingNumber)}
              className="btn-primary"
              style={{ padding: '0.85rem 1.75rem' }}
            >
              <Truck size={18} /> Track Package Live
            </button>
            <button
              onClick={onBackToStore}
              className="btn-secondary"
              style={{ padding: '0.85rem 1.5rem' }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '2rem auto', padding: '0 1.5rem 4rem 1.5rem' }}>
      <button
        onClick={onBackToStore}
        className="btn-secondary"
        style={{ marginBottom: '1.5rem', padding: '0.5rem 1rem', fontSize: '0.88rem' }}
      >
        <ArrowLeft size={16} /> Back to Catalog
      </button>

      <h1 style={{ fontSize: '2.25rem', marginBottom: '2rem' }}>Secure Checkout</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
        {/* Shipping & Payment Form */}
        <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Truck size={20} color="var(--primary)" /> 1. Shipping Address
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Full Recipient Name</label>
                <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Street Address</label>
                <input type="text" name="address" required value={formData.address} onChange={handleChange} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>City</label>
                  <input type="text" name="city" required value={formData.city} onChange={handleChange} />
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Postal Code</label>
                  <input type="text" name="postalCode" required value={formData.postalCode} onChange={handleChange} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Country</label>
                  <input type="text" name="country" required value={formData.country} onChange={handleChange} />
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Phone Number</label>
                  <input type="text" name="phone" required value={formData.phone} onChange={handleChange} />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={20} color="var(--accent-cyan)" /> 2. Payment Method
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {['Credit Card', 'UPI / NetBanking', 'PayPal', 'Cash on Delivery'].map(method => (
                <button
                  type="button"
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: paymentMethod === method ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: paymentMethod === method ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    color: '#ffffff',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    textAlign: 'left'
                  }}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || cart.length === 0}
            className="btn-primary"
            style={{ padding: '1rem', fontSize: '1.1rem' }}
          >
            {loading ? 'Processing Order...' : `Confirm & Place Order ($${cartSubtotal.toFixed(2)})`} <ArrowRight size={20} />
          </button>
        </form>

        {/* Order Summary Right Panel */}
        <div>
          <div className="glass-card" style={{ padding: '1.75rem', position: 'sticky', top: '100px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Order Summary</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '300px', overflowY: 'auto', marginBottom: '1.5rem', paddingRight: '0.5rem' }}>
              {cart.map(item => (
                <div key={item._id} style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <img src={item.image} alt={item.title} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{item.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Qty: {item.quantity} x ${item.price.toFixed(2)}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <span>Items Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-cyan)', fontSize: '0.9rem' }}>
                <span>Shipping</span>
                <span>FREE Express</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.35rem', fontWeight: 800, color: '#fff', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                <span>Total</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
