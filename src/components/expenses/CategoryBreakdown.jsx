import React from 'react';
import { Utensils, Plane, Film, ShoppingBag, MoreHorizontal } from 'lucide-react';

export const CATEGORY_CONFIG = {
  food: { label: 'Food & Dining', icon: Utensils, color: '#ff9f43', bg: 'rgba(255, 159, 67, 0.15)', border: 'rgba(255, 159, 67, 0.3)' },
  travel: { label: 'Travel & Commute', icon: Plane, color: '#000000', bg: '#f0f0f0', border: 'rgba(3, 218, 198, 0.3)' },
  entertainment: { label: 'Entertainment & Leisure', icon: Film, color: '#000000', bg: '#f0f0f0', border: '#d4d4d4' },
  shopping: { label: 'Shopping & Retail', icon: ShoppingBag, color: '#ff6b9d', bg: 'rgba(255, 107, 157, 0.15)', border: 'rgba(255, 107, 157, 0.3)' },
  other: { label: 'Other & Miscellaneous', icon: MoreHorizontal, color: '#48dbfb', bg: 'rgba(72, 219, 251, 0.15)', border: 'rgba(72, 219, 251, 0.3)' }
};

export default function CategoryBreakdown({ expenseData = {}, total = 0 }) {
  const categories = ['food', 'travel', 'entertainment', 'shopping', 'other'];

  return (
    <div className="glass-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Category Breakdown</h3>
          <p style={{ fontSize: '0.84rem', color: '#525252' }}>Detailed distribution of current spending</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '0.8rem', color: '#525252', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total</span>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#000000' }}>
            ₹{Number(total).toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {categories.map((catKey) => {
          const config = CATEGORY_CONFIG[catKey];
          const Icon = config.icon;
          const amount = Number(expenseData[catKey] || 0);
          const percentage = total > 0 ? Math.round((amount / total) * 100) : 0;

          return (
            <div
              key={catKey}
              style={{
                background: '#f7f7f7',
                border: '1px solid #f0f0f0',
                borderRadius: '12px',
                padding: '14px 16px',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: config.bg,
                      border: `1px solid ${config.border}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: config.color
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{config.label}</div>
                    <div style={{ fontSize: '0.78rem', color: '#737373' }}>{percentage}% of total</div>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    ₹{amount.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div
                style={{
                  width: '100%',
                  height: '6px',
                  borderRadius: '3px',
                  background: '#e5e5e5',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: `${percentage}%`,
                    height: '100%',
                    borderRadius: '3px',
                    background: config.color,
                    boxShadow: `0 0 8px ${config.color}60`,
                    transition: 'width 0.5s ease-out'
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
