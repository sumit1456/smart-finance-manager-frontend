import React, { useState, useEffect, useRef } from 'react';
import { Mail, CheckCircle2, RefreshCw, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function OtpVerificationCard({ email, onSuccess, onBack }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState(`We've sent a 6-digit verification code to ${email}`);
  const [countdown, setCountdown] = useState(60);

  const inputRefs = useRef([]);
  const { verifyOtp, resendOtp } = useAuth();

  // Timer countdown effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Focus on first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index, value) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    // Handle single character input
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    // Move to next input if filled
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // If all 6 digits filled, trigger auto-submit
    const fullCode = newOtp.join('');
    if (fullCode.length === 6) {
      handleVerify(fullCode);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (!/^\d{6}$/.test(pastedData)) {
      setError('Please paste a valid 6-digit numeric code.');
      return;
    }

    const digits = pastedData.split('').slice(0, 6);
    setOtp(digits);
    setError('');
    inputRefs.current[5]?.focus();
    handleVerify(pastedData);
  };

  const handleVerify = async (codeToVerify) => {
    const code = codeToVerify || otp.join('');
    if (code.length !== 6) {
      setError('Please enter all 6 digits of the verification code.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await verifyOtp(email, code);
      if (res.success) {
        if (onSuccess) onSuccess(res.user);
      } else {
        setError(res.error || 'Verification failed. Please check the code.');
      }
    } catch (err) {
      setError(err.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || resending) return;

    try {
      setResending(true);
      setError('');
      const res = await resendOtp(email);
      if (res.success) {
        setInfoMessage(`A fresh 6-digit code was sent to ${email}`);
        setCountdown(60);
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      } else {
        setError(res.error || 'Failed to resend verification code.');
      }
    } catch (err) {
      setError(err.message || 'Failed to resend code.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div
      className="animate-scale-in"
      style={{
        width: '100%',
        maxWidth: '460px',
        padding: '36px 28px',
        textAlign: 'center'
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(3, 218, 198, 0.2) 0%, rgba(187, 134, 252, 0.2) 100%)',
          border: '1px solid rgba(3, 218, 198, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          color: '#03dac6',
          boxShadow: '0 8px 24px rgba(3, 218, 198, 0.25)'
        }}
      >
        <ShieldCheck size={32} strokeWidth={2.2} />
      </div>

      <h2 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>
        Check Your Email
      </h2>

      <p style={{ color: '#9a9db2', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '24px' }}>
        We have sent a 6-digit verification code to:
        <br />
        <strong style={{ color: '#03dac6', wordBreak: 'break-all' }}>{email}</strong>
      </p>

      {/* Info / Success message */}
      {infoMessage && !error && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'rgba(3, 218, 198, 0.1)',
            border: '1px solid rgba(3, 218, 198, 0.25)',
            color: '#03dac6',
            fontSize: '0.84rem',
            marginBottom: '20px'
          }}
        >
          {infoMessage}
        </div>
      )}

      {/* Error alert */}
      {error && (
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '10px',
            background: 'rgba(207, 102, 121, 0.15)',
            border: '1px solid rgba(207, 102, 121, 0.35)',
            color: '#cf6679',
            fontSize: '0.86rem',
            marginBottom: '20px',
            textAlign: 'left'
          }}
        >
          {error}
        </div>
      )}

      {/* 6 Digit Input Group */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          marginBottom: '28px'
        }}
        onPaste={handlePaste}
      >
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            style={{
              width: '48px',
              height: '56px',
              borderRadius: '12px',
              border: digit ? '2px solid #03dac6' : '1px solid rgba(255, 255, 255, 0.15)',
              background: digit ? 'rgba(3, 218, 198, 0.08)' : 'rgba(255, 255, 255, 0.04)',
              color: '#ffffff',
              fontSize: '1.4rem',
              fontWeight: 700,
              textAlign: 'center',
              outline: 'none',
              transition: 'all 0.2s ease',
              boxShadow: digit ? '0 0 12px rgba(3, 218, 198, 0.3)' : 'none'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#03dac6';
              e.target.style.boxShadow = '0 0 15px rgba(3, 218, 198, 0.35)';
            }}
            onBlur={(e) => {
              if (!otp[index]) {
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                e.target.style.boxShadow = 'none';
              }
            }}
          />
        ))}
      </div>

      {/* Submit Button */}
      <button
        type="button"
        className="btn btn-secondary btn-full"
        onClick={() => handleVerify()}
        disabled={loading || otp.join('').length !== 6}
        style={{ height: '48px', marginBottom: '18px', fontSize: '0.95rem' }}
      >
        {loading ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle2 size={18} />}
        <span>{loading ? 'Verifying Code...' : 'Verify & Continue'}</span>
      </button>

      {/* Resend & Timer */}
      <div style={{ fontSize: '0.86rem', color: '#888b9e', marginBottom: '20px' }}>
        {countdown > 0 ? (
          <span>
            Resend code in <strong style={{ color: '#fff' }}>{countdown}s</strong>
          </span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            style={{
              background: 'none',
              border: 'none',
              color: '#03dac6',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.88rem'
            }}
          >
            <RefreshCw size={14} className={resending ? 'animate-spin' : ''} />
            {resending ? 'Sending new code...' : 'Resend Verification Code'}
          </button>
        )}
      </div>

      {/* Change email / Back */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: '#7e8194',
            cursor: 'pointer',
            fontSize: '0.84rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'color 0.2s'
          }}
          onMouseEnter={(e) => (e.target.style.color = '#fff')}
          onMouseLeave={(e) => (e.target.style.color = '#7e8194')}
        >
          <ArrowLeft size={14} /> Wrong email? Change details
        </button>
      )}
    </div>
  );
}
