import React from 'react';
import { Link } from 'react-router-dom';
import { Wallet, ShieldCheck, Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        background: '#0c0c14',
        padding: '40px 0 24px',
        color: '#8b8e9f',
        fontSize: '0.88rem'
      }}
    >
      <div className="app-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
            marginBottom: '32px'
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: '#fff' }}>
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #bb86fc 0%, #9d4edd 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#000'
                }}
              >
                <Wallet size={16} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>SFM.ai</span>
            </div>
            <p style={{ lineHeight: 1.5, color: '#7e8194', fontSize: '0.84rem' }}>
              Next-generation smart finance management platform with AI insights, real-time analytics, and investment planning tools.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h5 style={{ color: '#fff', fontSize: '0.92rem', marginBottom: '14px', fontWeight: 600 }}>Tools & Features</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><Link to="/dashboard" style={{ color: '#8b8e9f' }}>Dashboard</Link></li>
              <li><Link to="/expenses" style={{ color: '#8b8e9f' }}>Expense Manager</Link></li>
              <li><Link to="/analytics" style={{ color: '#8b8e9f' }}>Visual Analytics</Link></li>
              <li><Link to="/calculators/sip" style={{ color: '#8b8e9f' }}>SIP Wealth Builder</Link></li>
              <li><Link to="/calculators/lumpsum" style={{ color: '#8b8e9f' }}>Lumpsum Calculator</Link></li>
            </ul>
          </div>

          {/* AI & Security */}
          <div>
            <h5 style={{ color: '#fff', fontSize: '0.92rem', marginBottom: '14px', fontWeight: 600 }}>Intelligence & Privacy</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#bb86fc', fontSize: '0.85rem' }}>
                <Sparkles size={16} /> Powered by Gemini AI
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#03dac6', fontSize: '0.85rem' }}>
                <ShieldCheck size={16} /> Bank-grade Security Hash
              </div>
              <Link to="/contact" style={{ color: '#8b8e9f', marginTop: '6px' }}>
                Support & Feedback
              </Link>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            paddingTop: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            fontSize: '0.82rem'
          }}
        >
          <div>
            © {new Date().getFullYear()} Smart Finance Manager. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            Built with React 19 & Python Flask
          </div>
        </div>
      </div>
    </footer>
  );
}
