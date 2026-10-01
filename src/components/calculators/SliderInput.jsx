import React from 'react';

export default function SliderInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix = '',
  suffix = '',
  info
}) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="form-group" style={{ marginBottom: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <label style={{ fontSize: '0.9rem', color: '#c5c8d8', fontWeight: 500 }}>{label}</label>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            background: '#1a1a26',
            border: '1px solid rgba(187, 134, 252, 0.3)',
            borderRadius: '8px',
            padding: '4px 10px',
            color: '#bb86fc',
            fontWeight: 700,
            fontSize: '1rem'
          }}
        >
          {prefix && <span style={{ marginRight: '4px' }}>{prefix}</span>}
          <input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (!isNaN(val)) {
                onChange(Math.min(Math.max(val, min), max));
              }
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '1rem',
              fontWeight: 700,
              width: `${Math.max(String(value).length * 10 + 10, 45)}px`,
              outline: 'none',
              textAlign: 'right'
            }}
          />
          {suffix && <span style={{ marginLeft: '4px', fontSize: '0.85rem', color: '#9598a6' }}>{suffix}</span>}
        </div>
      </div>

      {/* Slider Range */}
      <div style={{ position: 'relative', margin: '14px 0 6px' }}>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="custom-range"
          style={{
            background: `linear-gradient(to right, #bb86fc 0%, #bb86fc ${percentage}%, #252536 ${percentage}%, #252536 100%)`
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#686b7c' }}>
        <span>{prefix}{min.toLocaleString('en-IN')}{suffix}</span>
        {info && <span>{info}</span>}
        <span>{prefix}{max.toLocaleString('en-IN')}{suffix}</span>
      </div>
    </div>
  );
}
