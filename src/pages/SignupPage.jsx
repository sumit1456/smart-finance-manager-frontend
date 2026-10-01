import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wallet, UserPlus, Lock, Mail, User, Loader2, ArrowRight } from 'lucide-react';
import OtpVerificationCard from '../components/OtpVerificationCard';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    password: '',
    confirm_password: ''
  });
  const [step, setStep] = useState('form'); // 'form' | 'otp'
  const [otpEmail, setOtpEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fname, lname, email, password, confirm_password } = formData;

    if (!fname || !lname || !email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirm_password) {
      setError('Passwords do not match. Please re-check.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await signup(formData);
      if (res.require_otp) {
        setOtpEmail(res.email || email);
        setStep('otp');
      } else if (res.success) {
        navigate('/dashboard', { replace: true });
      } else {
        setError(res.error || 'Registration failed.');
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSuccess = () => {
    navigate('/dashboard', { replace: true });
  };

  return (
    <div
      className="animate-fade-in"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 180px)',
        padding: '40px 20px'
      }}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '480px',
          padding: step === 'otp' ? '12px' : '36px 32px',
          border: '1px solid rgba(187, 134, 252, 0.25)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
        }}
      >
        {step === 'otp' ? (
          <OtpVerificationCard
            email={otpEmail}
            onSuccess={handleOtpSuccess}
            onBack={() => setStep('form')}
          />
        ) : (
          <>
            {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #03dac6 0%, #00a896 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              boxShadow: '0 6px 20px rgba(3, 218, 198, 0.35)',
              color: '#051614'
            }}
          >
            <Wallet size={26} strokeWidth={2.4} />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '6px' }}>Create Account</h2>
          <p style={{ color: '#888b9e', fontSize: '0.88rem' }}>
            Start managing and multiplying your wealth today
          </p>
        </div>

        {/* Error notification */}
        {error && (
          <div
            style={{
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'rgba(207, 102, 121, 0.15)',
              border: '1px solid rgba(207, 102, 121, 0.3)',
              color: '#cf6679',
              fontSize: '0.88rem',
              marginBottom: '20px'
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">First Name</label>
              <div style={{ position: 'relative' }}>
                <User
                  size={16}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#7e8194'
                  }}
                />
                <input
                  type="text"
                  name="fname"
                  className="form-input"
                  style={{ paddingLeft: '36px' }}
                  placeholder="John"
                  value={formData.fname}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                name="lname"
                className="form-input"
                placeholder="Doe"
                value={formData.lname}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={16}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#7e8194'
                }}
              />
              <input
                type="email"
                name="email"
                className="form-input"
                style={{ paddingLeft: '38px' }}
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#7e8194'
                }}
              />
              <input
                type="password"
                name="password"
                className="form-input"
                style={{ paddingLeft: '38px' }}
                placeholder="Min. 6 characters"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#7e8194'
                }}
              />
              <input
                type="password"
                name="confirm_password"
                className="form-input"
                style={{ paddingLeft: '38px' }}
                placeholder="Re-enter password"
                value={formData.confirm_password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-secondary btn-full"
            disabled={loading}
            style={{ height: '48px', marginTop: '8px' }}
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <UserPlus size={18} />}
            <span>{loading ? 'Creating account...' : 'Register Account'}</span>
          </button>
        </form>

        {/* Login Redirect */}
        <div
          style={{
            marginTop: '24px',
            textAlign: 'center',
            fontSize: '0.88rem',
            color: '#888b9e',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '20px'
          }}
        >
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#03dac6', fontWeight: 600 }}>
            Sign In <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />
          </Link>
        </div>
        </>
        )}
      </div>
    </div>
  );
}
