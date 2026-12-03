import React, { useState } from 'react';
import Modal from '../common/Modal';
import { CATEGORY_CONFIG } from './CategoryBreakdown';
import { Trash2, Loader2 } from 'lucide-react';

export default function DeleteExpenseModal({ isOpen, onClose, onDeleteSuccess, expenseData = {} }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const currentAvailable = Number(expenseData[category] || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const numAmount = Number(amount);

    if (!numAmount || numAmount <= 0) {
      setError('Please enter an amount greater than 0.');
      return;
    }

    if (numAmount > currentAvailable) {
      setError(`Cannot deduct ₹${numAmount.toLocaleString('en-IN')}. Current balance in ${category.toUpperCase()} is only ₹${currentAvailable.toLocaleString('en-IN')}.`);
      return;
    }

    try {
      setLoading(true);
      setError('');
      await onDeleteSuccess(numAmount, category);
      setAmount('');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to deduct expense.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Deduct / Refund Expense" maxWidth="480px">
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

        {/* Category Select */}
        <div className="form-group">
          <label className="form-label">Category to Deduct From</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
              <option key={key} value={key}>
                {config.label} (Current: ₹{Number(expenseData[key] || 0).toLocaleString('en-IN')})
              </option>
            ))}
          </select>
          <div style={{ marginTop: '6px', fontSize: '0.82rem', color: '#737373' }}>
            Available to deduct: <strong style={{ color: '#000000' }}>₹{currentAvailable.toLocaleString('en-IN')}</strong>
          </div>
        </div>

        {/* Amount Input */}
        <div className="form-group">
          <label className="form-label">Deduction Amount (₹)</label>
          <div style={{ position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '1.2rem',
                color: '#cf6679',
                fontWeight: 700
              }}
            >
              ₹
            </span>
            <input
              type="number"
              className="form-input"
              style={{ paddingLeft: '38px', fontSize: '1.15rem', fontWeight: 600 }}
              placeholder={`Max: ${currentAvailable}`}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              max={currentAvailable}
              step="1"
              required
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-danger btn-full"
          disabled={loading || currentAvailable <= 0}
          style={{ height: '46px' }}
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
          <span>{loading ? 'Deducting...' : 'Deduct Amount'}</span>
        </button>
      </form>
    </Modal>
  );
}
