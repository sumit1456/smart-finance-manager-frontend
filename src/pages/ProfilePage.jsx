import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/common/Modal';
import { User, Mail, Calendar, ShieldAlert, Trash2, AlertTriangle, Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { user, deleteAccount, showToast } = useAuth();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (confirmText !== 'DELETE') {
      showToast("Please type 'DELETE' to confirm account removal.", 'error');
      return;
    }

    try {
      setLoading(true);
      const res = await deleteAccount();
      if (res.success) {
        navigate('/login');
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete account', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="app-container" style={{ maxWidth: '780px' }}>
        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '4px' }}>
            Account <span className="text-gradient-purple">Profile</span>
          </h1>
          <p style={{ color: '#8b8e9f', fontSize: '0.9rem', margin: 0 }}>
            Manage your personal profile and account credentials.
          </p>
        </div>

        {/* Profile Card */}
        <div className="glass-card" style={{ padding: '32px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap', marginBottom: '28px' }}>
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #bb86fc 0%, #9d4edd 100%)',
                color: '#0d0914',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                fontWeight: 800,
                boxShadow: '0 8px 25px rgba(187, 134, 252, 0.4)'
              }}
            >
              {user?.fname?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>
                {user?.fname} {user?.lname}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9598a6', fontSize: '0.9rem' }}>
                <Mail size={16} />
                <span>{user?.email}</span>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              paddingTop: '24px'
            }}
          >
            <div style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.03)' }}>
              <span style={{ fontSize: '0.78rem', color: '#7e8194', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                First Name
              </span>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', marginTop: '4px' }}>
                {user?.fname || 'N/A'}
              </div>
            </div>

            <div style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.03)' }}>
              <span style={{ fontSize: '0.78rem', color: '#7e8194', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Last Name
              </span>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', marginTop: '4px' }}>
                {user?.lname || 'N/A'}
              </div>
            </div>

            <div style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.03)' }}>
              <span style={{ fontSize: '0.78rem', color: '#7e8194', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Account ID
              </span>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#bb86fc', marginTop: '4px' }}>
                SFM-#{user?.id || '001'}
              </div>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div
          className="glass-card"
          style={{
            padding: '28px',
            border: '1px solid rgba(207, 102, 121, 0.3)',
            background: 'rgba(207, 102, 121, 0.04)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: '#cf6679' }}>
            <ShieldAlert size={20} />
            <h3 style={{ fontSize: '1.15rem', color: '#cf6679', margin: 0 }}>Danger Zone</h3>
          </div>
          <p style={{ color: '#9598a6', fontSize: '0.88rem', marginBottom: '20px' }}>
            Permanently delete your account and all associated transaction records. This action cannot be undone.
          </p>
          <button
            onClick={() => setDeleteModalOpen(true)}
            className="btn btn-danger"
          >
            <Trash2 size={16} />
            <span>Delete My Account</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Account Deletion"
        maxWidth="460px"
      >
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: 'rgba(207, 102, 121, 0.2)',
              color: '#cf6679',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}
          >
            <AlertTriangle size={26} />
          </div>
          <h4 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>
            Are you absolutely sure?
          </h4>
          <p style={{ color: '#9598a6', fontSize: '0.86rem', lineHeight: 1.5 }}>
            This will permanently erase your user profile, all recorded expenses, and AI query logs.
          </p>
        </div>

        <div className="form-group">
          <label className="form-label" style={{ textAlign: 'center' }}>
            Type <strong style={{ color: '#cf6679' }}>DELETE</strong> to confirm:
          </label>
          <input
            type="text"
            className="form-input"
            style={{ textAlign: 'center', letterSpacing: '2px', fontWeight: 700 }}
            placeholder="DELETE"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <button
            type="button"
            className="btn btn-outline"
            style={{ flex: 1 }}
            onClick={() => setDeleteModalOpen(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            style={{ flex: 1 }}
            disabled={confirmText !== 'DELETE' || loading}
            onClick={handleDelete}
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
            <span>{loading ? 'Deleting...' : 'Delete Forever'}</span>
          </button>
        </div>
      </Modal>
    </div>
  );
}
