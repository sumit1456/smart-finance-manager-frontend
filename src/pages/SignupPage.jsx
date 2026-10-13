import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wallet, UserPlus, Lock, Mail, User, Loader2, ArrowRight, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';
import OtpVerificationCard from '../components/OtpVerificationCard';

// ── helpers ──────────────────────────────────────────────────────────────────
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_RE  = /^[a-zA-Z\s'-]{2,}$/;

// Password strength rules
const PWD_RULES = [
  { label: 'At least 8 characters',        test: (p) => p.length >= 8 },
  { label: 'One uppercase letter (A-Z)',    test: (p) => /[A-Z]/.test(p) },
  { label: 'One lowercase letter (a-z)',    test: (p) => /[a-z]/.test(p) },
  { label: 'One number (0-9)',              test: (p) => /\d/.test(p) },
  { label: 'One special character (!@#…)', test: (p) => /[^A-Za-z0-9]/.test(p) },
];

function FieldError({ msg }) {
  if (!msg) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px', color: '#cf6679', fontSize: '0.78rem' }}>
      <AlertCircle size={13} />
      <span>{msg}</span>
    </div>
  );
}

function PasswordStrength({ password }) {
  if (!password) return null;
  const passed  = PWD_RULES.filter((r) => r.test(password)).length;
  const strength = passed <= 1 ? 'Weak' : passed <= 3 ? 'Fair' : passed === 4 ? 'Good' : 'Strong';
  const colors  = { Weak: '#cf6679', Fair: '#f6ad55', Good: '#68d391', Strong: '#03dac6' };
  const color   = colors[strength];

  return (
    <div style={{ marginTop: '8px' }}>
      {/* bar */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '6px' }}>
        {PWD_RULES.map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: '3px',
              borderRadius: '2px',
              background: i < passed ? color : 'rgba(255,255,255,0.1)',
              transition: 'background 0.3s'
            }}
          />
        ))}
      </div>
      {/* label */}
      <p style={{ fontSize: '0.75rem', color, marginBottom: '6px', fontWeight: 600 }}>
        Password strength: {strength}
      </p>
      {/* checklist */}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {PWD_RULES.map((rule) => {
          const ok = rule.test(password);
          return (
            <li
              key={rule.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '0.75rem',
                color: ok ? '#68d391' : '#888b9e',
                marginBottom: '2px',
                transition: 'color 0.2s'
              }}
            >
              <CheckCircle2 size={11} style={{ flexShrink: 0, opacity: ok ? 1 : 0.35 }} />
              {rule.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function SignupPage() {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    password: '',
    confirm_password: ''
  });
  const [showPwd, setShowPwd]         = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [step, setStep]               = useState('form'); // 'form' | 'otp'
  const [otpEmail, setOtpEmail]       = useState('');
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [fieldErrors, setFieldErrors] = useState({
    fname: '', lname: '', email: '', password: '', confirm_password: ''
  });

  const { signup } = useAuth();
  const navigate   = useNavigate();

  // ── validators ────────────────────────────────────────────────────────────
  const validators = {
    fname: (v) => {
      if (!v.trim()) return 'First name is required.';
      if (!NAME_RE.test(v.trim())) return 'First name must be at least 2 letters (no numbers).';
      return '';
    },
    lname: (v) => {
      if (!v.trim()) return 'Last name is required.';
      if (!NAME_RE.test(v.trim())) return 'Last name must be at least 2 letters (no numbers).';
      return '';
    },
    email: (v) => {
      if (!v) return 'Email is required.';
      if (!EMAIL_RE.test(v)) return 'Enter a valid email (e.g. name@example.com).';
      return '';
    },
    password: (v) => {
      if (!v) return 'Password is required.';
      if (v.length < 8) return 'Password must be at least 8 characters.';
      if (!/[A-Z]/.test(v)) return 'Password needs at least one uppercase letter.';
      if (!/[a-z]/.test(v)) return 'Password needs at least one lowercase letter.';
      if (!/\d/.test(v)) return 'Password needs at least one number.';
      if (!/[^A-Za-z0-9]/.test(v)) return 'Password needs at least one special character.';
      return '';
    },
    confirm_password: (v, pwd) => {
      if (!v) return 'Please confirm your password.';
      if (v !== pwd) return 'Passwords do not match.';
      return '';
    },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    const errVal = name === 'confirm_password'
      ? validators.confirm_password(value, updated.password)
      : validators[name]?.(value) ?? '';

    setFieldErrors((prev) => ({ ...prev, [name]: errVal }));
  };

  // ── submit ────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fname, lname, email, password, confirm_password } = formData;

    const errs = {
      fname:            validators.fname(fname),
      lname:            validators.lname(lname),
      email:            validators.email(email),
      password:         validators.password(password),
      confirm_password: validators.confirm_password(confirm_password, password),
    };
    setFieldErrors(errs);
    if (Object.values(errs).some(Boolean)) return;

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

  const handleOtpSuccess = () => navigate('/dashboard', { replace: true });

  // ── border helper ──────────────────────────────────────────────────────────
  const errStyle = (field) =>
    fieldErrors[field]
      ? { borderColor: 'rgba(207,102,121,0.7)', boxShadow: '0 0 0 2px rgba(207,102,121,0.15)' }
      : {};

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

            {/* Global error */}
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
            <form onSubmit={handleSubmit} noValidate>
              {/* Name row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {/* First name */}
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
                        color: fieldErrors.fname ? '#cf6679' : '#7e8194'
                      }}
                    />
                    <input
                      type="text"
                      name="fname"
                      className="form-input"
                      style={{ paddingLeft: '36px', ...errStyle('fname') }}
                      placeholder="John"
                      value={formData.fname}
                      onChange={handleChange}
                      onBlur={handleChange}
                    />
                  </div>
                  <FieldError msg={fieldErrors.fname} />
                </div>

                {/* Last name */}
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    name="lname"
                    className="form-input"
                    style={errStyle('lname')}
                    placeholder="Doe"
                    value={formData.lname}
                    onChange={handleChange}
                    onBlur={handleChange}
                  />
                  <FieldError msg={fieldErrors.lname} />
                </div>
              </div>

              {/* Email */}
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
                      color: fieldErrors.email ? '#cf6679' : '#7e8194'
                    }}
                  />
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    style={{ paddingLeft: '38px', ...errStyle('email') }}
                    placeholder="john.doe@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleChange}
                  />
                </div>
                <FieldError msg={fieldErrors.email} />
              </div>

              {/* Password */}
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
                      color: fieldErrors.password ? '#cf6679' : '#7e8194'
                    }}
                  />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    name="password"
                    className="form-input"
                    style={{ paddingLeft: '38px', paddingRight: '42px', ...errStyle('password') }}
                    placeholder="Min. 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((p) => !p)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#7e8194',
                      padding: 0,
                      lineHeight: 0
                    }}
                    tabIndex={-1}
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                  >
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                <PasswordStrength password={formData.password} />
                {!formData.password && <FieldError msg={fieldErrors.password} />}
              </div>

              {/* Confirm password */}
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
                      color: fieldErrors.confirm_password ? '#cf6679' : '#7e8194'
                    }}
                  />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    name="confirm_password"
                    className="form-input"
                    style={{ paddingLeft: '38px', paddingRight: '42px', ...errStyle('confirm_password') }}
                    placeholder="Re-enter password"
                    value={formData.confirm_password}
                    onChange={handleChange}
                    onBlur={handleChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#7e8194',
                      padding: 0,
                      lineHeight: 0
                    }}
                    tabIndex={-1}
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                  >
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                <FieldError msg={fieldErrors.confirm_password} />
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
