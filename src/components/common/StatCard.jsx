import React from 'react';

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = '#bb86fc',
  glowColor = 'rgba(187, 134, 252, 0.25)',
  trend
}) {
  return (
    <div
      className="glass-card"
      style={{
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      {/* Background glow accent */}
      <div
        style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          background: glowColor,
          filter: 'blur(30px)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <span style={{ color: '#9598a6', fontSize: '0.88rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {title}
        </span>
        {Icon && (
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: `rgba(255, 255, 255, 0.05)`,
              border: `1px solid ${color}40`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: color
            }}
          >
            <Icon size={22} />
          </div>
        )}
      </div>

      <div>
        <div
          style={{
            fontSize: '1.85rem',
            fontWeight: 800,
            color: '#fff',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.02em',
            marginBottom: '6px'
          }}
        >
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: '0.84rem', color: '#7c8094', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {trend && <span style={{ color: trend.positive ? '#03dac6' : '#cf6679', fontWeight: 600 }}>{trend.text}</span>}
            <span>{subtitle}</span>
          </div>
        )}
      </div>
    </div>
  );
}
