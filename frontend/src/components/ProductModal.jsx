import React, { useState } from 'react';
import { X, Star, ShoppingBag, Truck, ShieldCheck, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductModal = ({ product, onClose, showToast }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!product) return null;

  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    showToast(`Added ${quantity} x "${product.title}" to cart!`);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      animation: 'fadeIn 0.2s ease-out'
    }} onClick={onClose}>
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '850px',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          boxShadow: 'var(--shadow-lg)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            zIndex: 10,
            background: 'rgba(0, 0, 0, 0.5)',
            color: '#fff',
            border: '1px solid var(--border-color)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={20} />
        </button>

        {/* Product Image Panel */}
        <div style={{ background: '#0b0f19', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ width: '100%', maxHeight: '380px', objectFit: 'contain', borderRadius: 'var(--radius-md)' }}
          />
        </div>

        {/* Product Details Panel */}
        <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span className="badge badge-primary">{product.category}</span>
              {product.badge && <span className="badge badge-cyan">{product.badge}</span>}
            </div>

            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem', lineHeight: '1.25' }}>
              {product.title}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f59e0b', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <strong style={{ color: '#fff' }}>{product.rating}</strong>
              <span style={{ color: 'var(--text-dim)' }}>({product.numReviews} customer reviews)</span>
            </div>

            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginBottom: '1.25rem' }}>
              ${product.price.toFixed(2)}
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              {product.description}
            </p>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                <Truck size={16} color="var(--accent-cyan)" /> Express dispatch within 24 hours
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-main)' }}>
                <ShieldCheck size={16} color="var(--accent-emerald)" /> Authentic guaranteed product
              </div>
            </div>
          </div>

          <div>
            {/* Quantity Selector & Add Button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.25rem'
              }}>
                <button
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  style={{ background: 'transparent', color: '#fff', padding: '0.5rem' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{ padding: '0 1rem', fontWeight: 700, fontSize: '1rem' }}>{quantity}</span>
                <button
                  onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                  disabled={quantity >= product.stock}
                  style={{ background: 'transparent', color: '#fff', padding: '0.5rem' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="btn-primary"
                style={{ flex: 1, padding: '0.85rem 1.5rem', opacity: isOutOfStock ? 0.5 : 1 }}
              >
                <ShoppingBag size={18} /> {isOutOfStock ? 'Out of Stock' : `Add to Cart ($${(product.price * quantity).toFixed(2)})`}
              </button>
            </div>

            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textAlign: 'center' }}>
              Available inventory: {product.stock} units
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
