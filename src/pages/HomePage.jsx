import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Wallet,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  PieChart,
  Calculator,
  ArrowRight,
  CheckCircle2,
  Lock,
  Brain
} from 'lucide-react';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const features = [
    {
      icon: TrendingUp,
      title: 'Real-Time Expense Tracking',
      desc: 'Log and monitor your food, travel, entertainment, and retail spend with instant category insights.',
      color: '#03dac6'
    },
    {
      icon: Brain,
      title: 'Gemini AI Financial Coach',
      desc: 'Receive personalized recommendations, spending optimization tips, and budget audits on-demand.',
      color: '#bb86fc'
    },
    {
      icon: Calculator,
      title: 'SIP & Lumpsum Wealth Calculators',
      desc: 'Project compound interest, calculate mutual fund goals, and visualize future wealth accumulation.',
      color: '#ff9f43'
    },
    {
      icon: PieChart,
      title: 'Visual Analytics & Charts',
      desc: 'Interactive Doughnut and Bar charts giving you a 360-degree view of your monthly capital flow.',
      color: '#ff6b9d'
    },
    {
      icon: Lock,
      title: 'Bank-Grade Security',
      desc: 'Encrypted passwords with Werkzeug hashing and isolated user sessions ensure complete privacy.',
      color: '#48dbfb'
    },
    {
      icon: Sparkles,
      title: 'Sleek React 19 Experience',
      desc: 'Lightning-fast SPA navigation, glassmorphism aesthetics, and responsive layout across all devices.',
      color: '#9d4edd'
    }
  ];

  return (
    <div className="animate-fade-in" style={{ padding: '40px 0 80px' }}>
      <div className="app-container">
        {/* Hero Section */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '820px',
            margin: '0 auto 60px',
            position: 'relative'
          }}
        >
          {/* Top badge */}
          <div
            className="badge badge-purple"
            style={{
              padding: '8px 16px',
              fontSize: '0.82rem',
              marginBottom: '20px',
              display: 'inline-flex'
            }}
          >
            <Sparkles size={15} style={{ marginRight: '4px' }} />
            Next-Gen Personal Finance & AI Advisor
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              lineHeight: 1.15,
              marginBottom: '20px',
              fontWeight: 800
            }}
          >
            Master Your Money with{' '}
            <span className="text-gradient-purple">Intelligence</span> &{' '}
            <span className="text-gradient-cyan">Precision</span>
          </h1>

          <p
            style={{
              fontSize: '1.15rem',
              color: '#a0a3bd',
              lineHeight: 1.6,
              marginBottom: '32px'
            }}
          >
            Track daily expenses, uncover hidden spending leaks with Gemini AI, and plan wealth compounding with interactive SIP & Lumpsum growth engines.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Link to="/signup" className="btn btn-primary btn-lg">
              <span>Create Free Account</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              <span>Sign In to Dashboard</span>
            </Link>
          </div>

          {/* Highlights checklist */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '24px',
              marginTop: '32px',
              fontSize: '0.88rem',
              color: '#8b8e9f'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="#03dac6" /> No Credit Card Required
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="#03dac6" /> Integrated Gemini AI
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="#03dac6" /> Instant Visual Analytics
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div style={{ marginBottom: '80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Engineered for Financial Freedom</h2>
            <p style={{ color: '#888b9e' }}>Everything you need to budget, analyze, and build long-term wealth.</p>
          </div>

          <div className="grid-3">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="glass-card"
                  style={{
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    position: 'relative'
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: `${feat.color}15`,
                      border: `1px solid ${feat.color}35`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: feat.color
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '8px' }}>{feat.title}</h4>
                    <p style={{ fontSize: '0.88rem', color: '#888b9e', lineHeight: 1.55 }}>{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div
          className="glass-card"
          style={{
            padding: '48px 36px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.12) 0%, rgba(3, 218, 198, 0.08) 100%)',
            border: '1px solid rgba(187, 134, 252, 0.3)',
            borderRadius: '24px'
          }}
        >
          <h3 style={{ fontSize: '2rem', marginBottom: '12px', fontWeight: 800 }}>
            Start Managing Your Finances Smarter Today
          </h3>
          <p style={{ color: '#a0a3bd', maxWidth: '600px', margin: '0 auto 24px', fontSize: '1rem' }}>
            Join Smart Finance Manager and unlock full control over your income, spending, and investment milestones.
          </p>
          <Link to="/signup" className="btn btn-primary btn-lg">
            <span>Get Started Now</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
