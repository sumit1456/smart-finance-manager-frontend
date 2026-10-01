import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toast, setToast } = useAuth();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 size={20} color="#03dac6" />,
    error: <AlertCircle size={20} color="#cf6679" />,
    info: <Info size={20} color="#bb86fc" />
  };

  const borderColors = {
    success: 'rgba(3, 218, 198, 0.4)',
    error: 'rgba(207, 102, 121, 0.4)',
    info: 'rgba(187, 134, 252, 0.4)'
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        background: 'rgba(22, 22, 32, 0.95)',
        backdropFilter: 'blur(16px)',
        border: `1px solid ${borderColors[toast.type] || borderColors.info}`,
        borderRadius: '12px',
        padding: '14px 20px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
        color: '#fff',
        maxWidth: '420px',
        animation: 'fadeIn 0.3s ease-out'
      }}
    >
      <div>{icons[toast.type] || icons.info}</div>
      <div style={{ flex: 1, fontSize: '0.92rem', fontWeight: 500 }}>
        {toast.message}
      </div>
      <button
        onClick={() => setToast(null)}
        style={{
          background: 'none',
          border: 'none',
          color: '#888',
          cursor: 'pointer',
          padding: '2px',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
