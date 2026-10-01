import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wallet, LogIn, Lock, Mail, Loader2, ArrowRight } from 'lucide-react';
import OtpVerificationCard from '../components/OtpVerificationCard';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState('form'); // 'form' | 'otp'
  const [otpEmail, setOtpEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await login(email, password);
      if (res.require_otp) {
        setOtpEmail(res.email || email);
        setStep('otp');
      } else if (res.success) {
        navigate(from, { replace: true });
      } else {
        setError(res.error || 'Invalid email or password.');
      }
    } catch (err) {
      if (err.require_otp) {
        setOtpEmail(err.email || email);
        setStep('otp');
      } else {
        setError(err.message || 'Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSuccess = () => {
    navigate(from, { replace: true });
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
          maxWidth: '460px',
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
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #bb86fc 0%, #9d4edd 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  boxShadow: '0 6px 20px rgba(187, 134, 252, 0.4)',
                  color: '#0a0a0f'
                }}
              >
                <Wallet size={26} strokeWidth={2.4} />
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '6px' }}>Welcome Back</h2>
              <p style={{ color: '#888b9e', fontSize: '0.88rem' }}>
                Sign in to access your financial dashboard & AI insights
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
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail
                    size={18}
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
                    className="form-input"
                    style={{ paddingLeft: '42px' }}
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock
                    size={18}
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
                    className="form-input"
                    style={{ paddingLeft: '42px' }}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading}
                style={{ height: '48px', marginTop: '10px' }}
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
                <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              </button>
            </form>

            {/* Sign Up Redirect */}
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
              Don't have an account?{' '}
              <Link to="/signup" style={{ color: '#bb86fc', fontWeight: 600 }}>
                Create one for free <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
