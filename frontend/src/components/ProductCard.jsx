import React from 'react';
import { Star, ShoppingBag, Eye, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product, onSelectProduct, showToast }) => {
  const { addToCart } = useCart();
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1);
    showToast(`Added "${product.title}" to cart!`);
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer'
      }}
    >
      {/* Top Badge Overlay */}
      {product.badge && (
        <div style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 10 }}>
          <span className={`badge ${
            product.badge === 'Best Seller' ? 'badge-amber' :
            product.badge === 'Sale' ? 'badge-rose' :
            product.badge === 'New Arrival' ? 'badge-cyan' : 'badge-primary'
          }`}>
            {product.badge}
          </span>
        </div>
      )}

      {/* Product Image Container */}
      <div style={{
        position: 'relative',
        width: '100%',
        paddingTop: '75%', // 4:3 aspect ratio
        backgroundColor: '#0f172a',
        overflow: 'hidden'
      }}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
      </div>

      {/* Product Info */}
      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 600, letterSpacing: '0.05em' }}>
              {product.category}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#f59e0b', fontSize: '0.82rem', fontWeight: 600 }}>
              <Star size={14} fill="#f59e0b" color="#f59e0b" />
              <span>{product.rating}</span>
              <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>({product.numReviews})</span>
            </div>
          </div>

          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', lineHeight: '1.3' }}>
            {product.title}
          </h3>

          <p style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            marginBottom: '1rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {product.description}
          </p>
        </div>

        <div>
          {/* Stock status indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', marginBottom: '0.85rem' }}>
            {isOutOfStock ? (
              <span style={{ color: 'var(--accent-rose)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                <AlertTriangle size={13} /> Out of Stock
              </span>
            ) : isLowStock ? (
              <span style={{ color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                <AlertTriangle size={13} /> Low Stock ({product.stock} left)
              </span>
            ) : (
              <span style={{ color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 500 }}>
                <CheckCircle2 size={13} /> In Stock ({product.stock} available)
              </span>
            )}
          </div>

          {/* Price & Action Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Price</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff' }}>
                ${product.price.toFixed(2)}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="btn-primary"
              style={{
                padding: '0.55rem 1rem',
                fontSize: '0.85rem',
                opacity: isOutOfStock ? 0.5 : 1,
                cursor: isOutOfStock ? 'not-allowed' : 'pointer'
              }}
            >
              <ShoppingBag size={16} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
