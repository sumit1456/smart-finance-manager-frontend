import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div
      className="animate-fade-in"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 220px)',
        textAlign: 'center',
        padding: '40px 20px'
      }}
    >
      <div
        style={{
          width: '70px',
          height: '70px',
          borderRadius: '20px',
          background: 'rgba(207, 102, 121, 0.15)',
          color: '#cf6679',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '20px'
        }}
      >
        <AlertCircle size={36} />
      </div>

      <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '8px' }}>404</h1>
      <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '12px' }}>Page Not Found</h2>
      <p style={{ color: '#525252', maxWidth: '420px', marginBottom: '28px', fontSize: '0.92rem' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>

      <Link to="/" className="btn btn-primary">
        <Home size={18} />
        <span>Return to Home</span>
      </Link>
    </div>
  );
}
