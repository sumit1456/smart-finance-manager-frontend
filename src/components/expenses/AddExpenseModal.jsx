import React, { useState } from 'react';
import Modal from '../common/Modal';
import { CATEGORY_CONFIG } from './CategoryBreakdown';
import { PlusCircle, Loader2 } from 'lucide-react';

export default function AddExpenseModal({ isOpen, onClose, onAddSuccess }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const PRESETS = [100, 250, 500, 1000, 2500, 5000];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      setError('Please enter a valid expense amount greater than 0.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await onAddSuccess(Number(amount), category);
      setAmount('');
      setCategory('food');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add expense.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Expense" maxWidth="480px">
      <form onSubmit={handleSubmit}>
        {error && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '10px',
              background: 'rgba(207, 102, 121, 0.15)',
              border: '1px solid rgba(207, 102, 121, 0.3)',
              color: '#cf6679',
              fontSize: '0.86rem',
              marginBottom: '16px'
            }}
          >
            {error}
          </div>
        )}

        {/* Category Selection Chips */}
        <div className="form-group">
          <label className="form-label">Select Category</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {Object.entries(CATEGORY_CONFIG).map(([key, config]) => {
              const isSelected = category === key;
              const Icon = config.icon;
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => setCategory(key)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: isSelected ? config.bg : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected ? `2px solid ${config.color}` : '1px solid rgba(255, 255, 255, 0.08)',
                    color: isSelected ? '#fff' : '#9598a6',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: isSelected ? 600 : 400,
                    transition: 'all 0.2s ease',
                    textAlign: 'left'
                  }}
                >
                  <Icon size={16} color={isSelected ? config.color : '#888'} />
                  <span>{config.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Amount Input */}
        <div className="form-group">
          <label className="form-label">Expense Amount (₹)</label>
          <div style={{ position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '1.2rem',
                color: '#bb86fc',
                fontWeight: 700
              }}
            >
              ₹
            </span>
            <input
              type="number"
              className="form-input"
              style={{ paddingLeft: '38px', fontSize: '1.15rem', fontWeight: 600 }}
              placeholder="e.g. 500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              step="1"
              required
              autoFocus
            />
          </div>
        </div>

        {/* Quick Amount Presets */}
        <div style={{ marginBottom: '20px' }}>
          <span style={{ fontSize: '0.75rem', color: '#7e8194', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Quick Add
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
            {PRESETS.map((val) => (
              <button
                type="button"
                key={val}
                onClick={() => setAmount(val.toString())}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#bbb',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                +₹{val}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={loading}
          style={{ height: '46px' }}
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : <PlusCircle size={18} />}
          <span>{loading ? 'Adding Expense...' : 'Record Expense'}</span>
        </button>
      </form>
    </Modal>
  );
}
