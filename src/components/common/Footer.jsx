import React from 'react';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid #e2e8f0',
        background: '#ffffff',
        padding: '16px 0',
        color: '#64748b',
        fontSize: '0.82rem'
      }}
    >
      <div
        className="app-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <span>© {new Date().getFullYear()} Smart Finance Manager</span>
        <span>Personal Expense & Wealth Tracker</span>
      </div>
    </footer>
  );
}
