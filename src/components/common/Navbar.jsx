import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Wallet,
  LayoutDashboard,
  Receipt,
  PieChart,
  Calculator,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [calcDropdown, setCalcDropdown] = useState(false);
  const calcDropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!calcDropdown) return;
    const handleClickOutside = (e) => {
      if (calcDropdownRef.current && !calcDropdownRef.current.contains(e.target)) {
        setCalcDropdown(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setCalcDropdown(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [calcDropdown]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinkStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '7px 12px',
    borderRadius: '8px',
    fontSize: '0.88rem',
    fontWeight: isActive ? 600 : 500,
    color: isActive ? '#0f172a' : '#64748b',
    backgroundColor: isActive ? '#f1f5f9' : 'transparent',
    transition: 'all 0.15s ease',
    textDecoration: 'none'
  });

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '12px 0'
      }}
    >
      <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand / Logo */}
        <Link
          to={isAuthenticated ? "/dashboard" : "/login"}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: '#0f172a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff'
            }}
          >
            <Wallet size={18} strokeWidth={2.2} />
          </div>
          <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', letterSpacing: '-0.02em' }}>
            Smart Finance
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        {isAuthenticated && (
          <nav style={{ display: 'none', alignItems: 'center', gap: '6px' }} className="desktop-nav">
            <NavLink to="/dashboard" style={navLinkStyle}>
              <LayoutDashboard size={16} />
              Dashboard
            </NavLink>
            <NavLink to="/expenses" style={navLinkStyle}>
              <Receipt size={16} />
              Expenses & AI
            </NavLink>
            <NavLink to="/analytics" style={navLinkStyle}>
              <PieChart size={16} />
              Analytics
            </NavLink>

            {/* Calculators Dropdown */}
            <div style={{ position: 'relative' }} ref={calcDropdownRef}>
              <button
                onClick={() => setCalcDropdown(!calcDropdown)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: '#64748b',
                  background: 'none',
                  border: '1px solid transparent',
                  cursor: 'pointer'
                }}
              >
                <Calculator size={16} />
                Calculators
                <ChevronDown size={14} style={{ transform: calcDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>

              {calcDropdown && (
                <div
                  style={{
                    position: 'absolute',
                    top: '110%',
                    left: 0,
                    minWidth: '180px',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '6px',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    zIndex: 1100
                  }}
                >
                  <Link
                    to="/calculators/sip"
                    onClick={() => setCalcDropdown(false)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      color: '#0f172a',
                      fontSize: '0.85rem',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => (e.target.style.background = '#f1f5f9')}
                    onMouseLeave={(e) => (e.target.style.background = 'transparent')}
                  >
                    SIP Calculator
                  </Link>
                  <Link
                    to="/calculators/lumpsum"
                    onClick={() => setCalcDropdown(false)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      color: '#0f172a',
                      fontSize: '0.85rem',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => (e.target.style.background = '#f1f5f9')}
                    onMouseLeave={(e) => (e.target.style.background = 'transparent')}
                  >
                    Lumpsum Calculator
                  </Link>
                </div>
              )}
            </div>
          </nav>
        )}

        {/* User profile / Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Link
                to="/profile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  color: '#0f172a',
                  textDecoration: 'none',
                  fontSize: '0.86rem'
                }}
              >
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#e2e8f0',
                    color: '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.78rem',
                    fontWeight: 700
                  }}
                >
                  {user?.fname?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span style={{ fontWeight: 600 }}>{user?.fname || 'Account'}</span>
              </Link>

              <button
                onClick={handleLogout}
                className="btn btn-outline btn-sm"
                title="Log out"
                style={{ padding: '8px 12px' }}
              >
                <LogOut size={15} />
                <span style={{ display: 'none' }} className="logout-text">Logout</span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Link to="/login" className="btn btn-outline btn-sm">
                Log In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile hamburger toggle */}
          {isAuthenticated && (
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                color: '#0f172a',
                borderRadius: '8px',
                padding: '8px',
                cursor: 'pointer'
              }}
              className="mobile-toggle"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && isAuthenticated && (
        <div
          style={{
            padding: '16px 20px',
            borderTop: '1px solid #e2e8f0',
            marginTop: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            background: '#ffffff'
          }}
        >
          <NavLink to="/dashboard" onClick={() => setMobileOpen(false)} style={navLinkStyle}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink to="/expenses" onClick={() => setMobileOpen(false)} style={navLinkStyle}>
            <Receipt size={18} />
            Expenses & AI
          </NavLink>
          <NavLink to="/analytics" onClick={() => setMobileOpen(false)} style={navLinkStyle}>
            <PieChart size={18} />
            Analytics
          </NavLink>
          <NavLink to="/calculators/sip" onClick={() => setMobileOpen(false)} style={navLinkStyle}>
            <Calculator size={18} />
            SIP Calculator
          </NavLink>
          <NavLink to="/calculators/lumpsum" onClick={() => setMobileOpen(false)} style={navLinkStyle}>
            <Calculator size={18} />
            Lumpsum Calculator
          </NavLink>
          <NavLink to="/profile" onClick={() => setMobileOpen(false)} style={navLinkStyle}>
            <User size={18} />
            Profile
          </NavLink>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
          .logout-text { display: inline !important; }
        }
      `}</style>
    </header>
  );
}
