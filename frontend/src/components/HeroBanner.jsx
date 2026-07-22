import React from 'react';
import { Sparkles, ShieldCheck, Truck, RotateCcw, ArrowRight } from 'lucide-react';

export const HeroBanner = ({ selectedCategory, setSelectedCategory }) => {
  const categories = ['All', 'Audio', 'Wearables', 'Electronics', 'Home & Living', 'Accessories'];

  return (
    <div style={{
      position: 'relative',
      margin: '1.5rem auto 2rem auto',
      maxWidth: '1280px',
      borderRadius: 'var(--radius-lg)',
      background: 'linear-gradient(135deg, rgba(30, 41, 67, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)',
      border: '1px solid var(--border-highlight)',
      overflow: 'hidden',
      padding: '3rem 2.5rem',
      boxShadow: 'var(--shadow-lg)'
    }}>
      {/* Background ambient lighting */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        right: '-50px',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, transparent 70%)',
        pointerEvents: 'none',
        borderRadius: '50%'
      }} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '720px' }}>
        <div className="badge badge-primary" style={{ marginBottom: '1rem', padding: '0.35rem 0.85rem' }}>
          <Sparkles size={14} /> Summer Tech Fest 2026 • Up to 40% Off
        </div>

        <h1 style={{ fontSize: '2.75rem', lineHeight: '1.2', marginBottom: '1rem' }}>
          Experience Next-Level Tech & <span className="text-gradient">Minimalist Luxury</span>
        </h1>

        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
          Curated collection of high-fidelity audio gear, smart wearables, and premium home electronics with instant dispatch & express live tracking.
        </p>

        {/* Feature Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Truck size={18} color="var(--accent-cyan)" /> <strong>Free Priority Shipping</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={18} color="var(--accent-emerald)" /> <strong>2-Year Store Warranty</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <RotateCcw size={18} color="var(--accent-violet)" /> <strong>30-Day Money-Back Guarantee</strong>
          </div>
        </div>

        {/* Quick Category Filter Bar */}
        <div>
          <div style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-dim)', marginBottom: '0.65rem', fontWeight: 600 }}>
            Quick Category Filter
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.5rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  background: selectedCategory === cat
                    ? 'linear-gradient(135deg, var(--primary) 0%, #4f46e5 100%)'
                    : 'rgba(255, 255, 255, 0.06)',
                  color: selectedCategory === cat ? '#ffffff' : 'var(--text-muted)',
                  border: selectedCategory === cat ? 'none' : '1px solid var(--border-color)',
                  boxShadow: selectedCategory === cat ? '0 4px 12px var(--primary-glow)' : 'none'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
