import React from 'react';
import { ShoppingBag, Search, User, Shield, Package, LogOut, SlidersHorizontal, Store } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const Navbar = ({
  activePage,
  setActivePage,
  onOpenCart,
  onOpenAuth,
  searchQuery,
  setSearchQuery,
  showToast
}) => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(11, 15, 25, 0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '0.85rem 1.5rem'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => setActivePage('catalog')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer' }}
        >
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)'
          }}>
            <Store size={22} color="#ffffff" />
          </div>
          <div>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'Outfit', letterSpacing: '-0.03em' }}>
              Aura<span className="text-gradient">Store</span>
            </span>
            <span style={{
              display: 'block',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginTop: '-3px'
            }}>Next-Gen Retail</span>
          </div>
        </div>

        {/* Search Bar */}
        <div style={{ flex: 1, maxWidth: '460px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search audio, wearables, electronics..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activePage !== 'catalog') setActivePage('catalog');
            }}
            style={{ paddingLeft: '2.5rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-full)' }}
          />
        </div>

        {/* Navigation Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => setActivePage('catalog')}
            className={activePage === 'catalog' ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem' }}
          >
            <Store size={16} /> Catalog
          </button>

          {user && (
            <button
              onClick={() => setActivePage('orders')}
              className={activePage === 'orders' ? 'btn-primary' : 'btn-secondary'}
              style={{ padding: '0.5rem 1rem', fontSize: '0.88rem' }}
            >
              <Package size={16} /> My Orders
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => setActivePage('admin')}
              className={activePage === 'admin' ? 'btn-accent' : 'btn-secondary'}
              style={{ padding: '0.5rem 1rem', fontSize: '0.88rem', border: isAdmin ? '1px solid var(--accent-cyan)' : 'none' }}
            >
              <Shield size={16} /> Admin Console
            </button>
          )}

          {/* Cart Button with Count Badge */}
          <button
            onClick={onOpenCart}
            style={{
              position: 'relative',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.6rem 0.85rem',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <ShoppingBag size={18} color="#a5b4fc" />
            <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Cart</span>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
                color: '#fff',
                fontSize: '0.72rem',
                fontWeight: 700,
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 10px rgba(244, 63, 94, 0.6)'
              }}>
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth Button / Profile Menu */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '0.5rem', borderLeft: '1px solid var(--border-color)' }}>
              <div style={{ textAlign: 'right', display: 'none', mdDisplay: 'block' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{user.name}</div>
                <div style={{ fontSize: '0.72rem', color: user.role === 'admin' ? 'var(--accent-cyan)' : 'var(--text-muted)' }}>
                  {user.role === 'admin' ? '⚡ Admin' : '👤 Customer'}
                </div>
              </div>

              <button
                onClick={() => {
                  logout();
                  showToast('Logged out successfully');
                  if (activePage === 'admin') setActivePage('catalog');
                }}
                title="Logout"
                style={{
                  background: 'rgba(244, 63, 94, 0.15)',
                  color: '#fda4af',
                  border: '1px solid rgba(244, 63, 94, 0.3)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.55rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="btn-primary"
              style={{ padding: '0.55rem 1.1rem', fontSize: '0.88rem' }}
            >
              <User size={16} /> Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
