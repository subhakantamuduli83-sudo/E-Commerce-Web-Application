import React, { useState, useEffect } from 'react';
import { Package, Search, Truck, MapPin, Calendar, CreditCard, ChevronRight } from 'lucide-react';
import { OrderTimeline } from '../components/OrderTimeline';
import { useAuth } from '../context/AuthContext';

export const OrdersPage = ({ initialTrackNumber = '' }) => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [trackingQuery, setTrackingQuery] = useState(initialTrackNumber);
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackError, setTrackError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyOrders();
    if (initialTrackNumber) {
      handleTrackOrder(initialTrackNumber);
    }
  }, [token, initialTrackNumber]);

  const fetchMyOrders = async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch('/api/orders/my-orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Error loading my orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTrackOrder = async (queryToTrack) => {
    const query = queryToTrack || trackingQuery;
    if (!query.trim()) return;

    setTrackError('');
    try {
      const res = await fetch(`/api/orders/track/${encodeURIComponent(query.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Tracking number not found');
      setTrackedOrder(data);
    } catch (err) {
      setTrackError(err.message);
      setTrackedOrder(null);
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '2rem auto', padding: '0 1.5rem 4rem 1.5rem' }}>
      <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Package Tracking & Orders</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Track real-time shipment status or review your past purchase history.
      </p>

      {/* Live Order Tracking Lookup Bar */}
      <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Truck color="var(--accent-cyan)" size={20} /> Track Specific Package by Tracking Code
        </h3>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Enter Tracking Number (e.g. TRK-98412048)"
              value={trackingQuery}
              onChange={(e) => setTrackingQuery(e.target.value)}
              style={{ paddingLeft: '2.6rem' }}
            />
          </div>
          <button
            onClick={() => handleTrackOrder()}
            className="btn-accent"
            style={{ padding: '0.75rem 1.5rem' }}
          >
            Track Order
          </button>
        </div>

        {trackError && (
          <div style={{ marginTop: '1rem', color: 'var(--accent-rose)', fontSize: '0.88rem', background: 'rgba(244, 63, 94, 0.1)', padding: '0.65rem 1rem', borderRadius: 'var(--radius-sm)' }}>
            ⚠️ {trackError}
          </div>
        )}

        {/* Display Tracked Single Order Card */}
        {trackedOrder && (
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <span className="badge badge-cyan" style={{ marginBottom: '0.35rem' }}>{trackedOrder.trackingNumber}</span>
                <h3 style={{ fontSize: '1.35rem' }}>Status: <span style={{ color: 'var(--accent-cyan)' }}>{trackedOrder.status}</span></h3>
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>
                Total: ${trackedOrder.totalAmount.toFixed(2)}
              </div>
            </div>

            <OrderTimeline currentStatus={trackedOrder.status} statusHistory={trackedOrder.statusHistory} />
          </div>
        )}
      </div>

      {/* User Past Orders List */}
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>My Order History</h2>

      {loading ? (
        <div style={{ color: 'var(--text-muted)', padding: '2rem 0' }}>Loading orders...</div>
      ) : orders.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Package size={48} color="var(--text-dim)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ color: '#fff', marginBottom: '0.5rem' }}>No orders found</h3>
          <p style={{ fontSize: '0.9rem' }}>Orders you place will appear here along with live tracking status updates.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map(order => (
            <div key={order._id} className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                    <span className="badge badge-primary">{order.trackingNumber}</span>
                    <span className={`badge ${
                      order.status === 'Delivered' ? 'badge-emerald' :
                      order.status === 'Cancelled' ? 'badge-rose' : 'badge-amber'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={14} /> Placed on {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Order Total</div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff' }}>${order.totalAmount.toFixed(2)}</div>
                </div>
              </div>

              {/* Order Status Stepper */}
              <OrderTimeline currentStatus={order.status} statusHistory={order.statusHistory} />

              {/* Itemized Products */}
              <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255, 255, 255, 0.03)', padding: '0.65rem', borderRadius: 'var(--radius-sm)' }}>
                    <img src={item.image} alt={item.title} style={{ width: '42px', height: '42px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                    <div style={{ fontSize: '0.82rem' }}>
                      <div style={{ fontWeight: 600, color: '#fff', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.title}</div>
                      <div style={{ color: 'var(--text-muted)' }}>Qty: {item.quantity} • ${item.price.toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
