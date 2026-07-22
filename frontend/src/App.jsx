import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { AdminPage } from './pages/AdminPage';
import { ShieldCheck, Heart, Store } from 'lucide-react';

export function AppContent() {
  const [activePage, setActivePage] = useState('catalog'); // 'catalog' | 'checkout' | 'orders' | 'admin'
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [initialTrackNumber, setInitialTrackNumber] = useState('');

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleOrderCompleted = (trackingNumber) => {
    setInitialTrackNumber(trackingNumber);
    setActivePage('orders');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation Header */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showToast={showToast}
      />

      {/* Main Content Body */}
      <main style={{ flex: 1 }}>
        {activePage === 'catalog' && (
          <CatalogPage searchQuery={searchQuery} showToast={showToast} />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            onOrderCompleted={handleOrderCompleted}
            onBackToStore={() => setActivePage('catalog')}
            showToast={showToast}
          />
        )}

        {activePage === 'orders' && (
          <OrdersPage initialTrackNumber={initialTrackNumber} />
        )}

        {activePage === 'admin' && (
          <AdminPage showToast={showToast} />
        )}
      </main>

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => setActivePage('checkout')}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        showToast={showToast}
      />

      {/* Toast Notification Floating Alert */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">
            <ShieldCheck color="var(--accent-emerald)" size={20} />
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{
        background: 'rgba(11, 15, 25, 0.95)',
        borderTop: '1px solid var(--border-color)',
        padding: '3rem 1.5rem 2rem 1.5rem',
        marginTop: 'auto'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Store color="var(--primary)" size={24} />
              <span style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'Outfit' }}>
                Aura<span className="text-gradient">Store</span>
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.6' }}>
              Next-generation full-stack e-commerce web platform engineered with MongoDB, Express, and React for high performance & sleek user experience.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: '#fff' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActivePage('catalog'); }}>Product Catalog</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setActivePage('orders'); }}>Live Order Tracking</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setIsAuthOpen(true); }}>Customer Sign In</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setActivePage('admin'); }}>Admin Console</a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: '#fff' }}>Technology Stack</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="badge badge-primary">React 19</span>
              <span className="badge badge-cyan">Node.js API</span>
              <span className="badge badge-emerald">MongoDB</span>
              <span className="badge badge-amber">JWT Auth</span>
              <span className="badge badge-rose">Vanilla CSS</span>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--text-dim)' }}>
          <div>© 2026 AuraStore Technologies. All rights reserved.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            Built with <Heart size={14} color="var(--accent-rose)" fill="var(--accent-rose)" /> for E-Commerce Excellence
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}
