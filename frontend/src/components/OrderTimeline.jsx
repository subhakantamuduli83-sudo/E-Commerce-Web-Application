import React from 'react';
import { CheckCircle2, Clock, Truck, Package, Home, XCircle } from 'lucide-react';

export const OrderTimeline = ({ currentStatus, statusHistory = [] }) => {
  const steps = [
    { key: 'Pending', label: 'Order Placed', icon: Clock },
    { key: 'Processing', label: 'Processing', icon: Package },
    { key: 'Shipped', label: 'Dispatched', icon: Truck },
    { key: 'Out for Delivery', label: 'Out for Delivery', icon: Truck },
    { key: 'Delivered', label: 'Delivered', icon: Home }
  ];

  if (currentStatus === 'Cancelled') {
    return (
      <div style={{
        background: 'rgba(244, 63, 94, 0.15)',
        border: '1px solid rgba(244, 63, 94, 0.3)',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        color: '#fda4af'
      }}>
        <XCircle size={24} />
        <div>
          <strong style={{ fontSize: '1rem', display: 'block' }}>Order Cancelled</strong>
          <span style={{ fontSize: '0.85rem' }}>This order was cancelled. Refund has been initiated.</span>
        </div>
      </div>
    );
  }

  const getStepIndex = (status) => {
    switch (status) {
      case 'Pending': return 0;
      case 'Processing': return 1;
      case 'Shipped': return 2;
      case 'Out for Delivery': return 3;
      case 'Delivered': return 4;
      default: return 0;
    }
  };

  const activeIndex = getStepIndex(currentStatus);

  return (
    <div style={{ padding: '1rem 0' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${steps.length}, 1fr)`,
        position: 'relative',
        gap: '0.5rem'
      }}>
        {steps.map((step, index) => {
          const isCompleted = index <= activeIndex;
          const isCurrent = index === activeIndex;
          const IconComponent = step.icon;

          return (
            <div key={step.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 2 }}>
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div style={{
                  position: 'absolute',
                  top: '18px',
                  left: '50%',
                  width: '100%',
                  height: '3px',
                  background: index < activeIndex ? 'var(--accent-cyan)' : 'var(--border-color)',
                  zIndex: -1,
                  transition: 'background 0.3s ease'
                }} />
              )}

              {/* Step Icon Node */}
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: isCompleted ? 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--primary) 100%)' : 'rgba(255, 255, 255, 0.05)',
                border: isCurrent ? '2px solid #ffffff' : isCompleted ? 'none' : '1px solid var(--border-color)',
                boxShadow: isCurrent ? '0 0 15px var(--primary-glow)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isCompleted ? '#ffffff' : 'var(--text-dim)',
                marginBottom: '0.65rem',
                transition: 'all 0.3s ease'
              }}>
                {isCompleted ? <CheckCircle2 size={18} /> : <IconComponent size={18} />}
              </div>

              {/* Step Label */}
              <div style={{
                textAlign: 'center',
                fontSize: '0.78rem',
                fontWeight: isCurrent ? 700 : 500,
                color: isCompleted ? '#ffffff' : 'var(--text-dim)'
              }}>
                {step.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* History Log Snippets */}
      {statusHistory && statusHistory.length > 0 && (
        <div style={{
          marginTop: '1.5rem',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-sm)',
          padding: '1rem'
        }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-cyan)', uppercase: true, marginBottom: '0.5rem' }}>
            Tracking Updates
          </div>
          {statusHistory.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', borderBottom: idx === statusHistory.length - 1 ? 'none' : '1px solid rgba(255, 255, 255, 0.04)', padding: '0.4rem 0' }}>
              <div>
                <strong style={{ color: '#fff' }}>{item.status}: </strong>
                <span style={{ color: 'var(--text-muted)' }}>{item.note}</span>
              </div>
              <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>
                {new Date(item.timestamp).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
