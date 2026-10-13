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
  Mail,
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
    gap: '8px',
    padding: '8px 14px',
    borderRadius: '10px',
    fontSize: '0.9rem',
    fontWeight: 500,
    color: isActive ? '#bb86fc' : '#a0a3bd',
    backgroundColor: isActive ? 'rgba(187, 134, 252, 0.12)' : 'transparent',
    border: isActive ? '1px solid rgba(187, 134, 252, 0.25)' : '1px solid transparent',
    transition: 'all 0.2s ease',
    textDecoration: 'none'
  });

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'rgba(10, 10, 15, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '12px 0'
      }}
    >
      <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand / Logo */}
        <Link
          to={isAuthenticated ? "/dashboard" : "/"}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #bb86fc 0%, #9d4edd 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(187, 134, 252, 0.4)',
              color: '#0a0a0f'
            }}
          >
            <Wallet size={22} strokeWidth={2.4} />
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f5f6fa', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              SFM<span style={{ color: '#bb86fc' }}>.ai</span>
            </div>
            <div style={{ fontSize: '0.68rem', color: '#888b9e', fontWeight: 600, letterSpacing: '0.05em' }}>
              SMART FINANCE
            </div>
          </div>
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
                  color: '#a0a3bd',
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
                    background: '#161622',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    padding: '8px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    zIndex: 1100
                  }}
                >
                  <Link
                    to="/calculators/sip"
                    onClick={() => setCalcDropdown(false)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      color: '#ddd',
                      fontSize: '0.85rem',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => (e.target.style.background = 'rgba(187, 134, 252, 0.15)')}
                    onMouseLeave={(e) => (e.target.style.background = 'transparent')}
                  >
                    SIP Calculator
                  </Link>
                  <Link
                    to="/calculators/lumpsum"
                    onClick={() => setCalcDropdown(false)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      color: '#ddd',
                      fontSize: '0.85rem',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => (e.target.style.background = 'rgba(187, 134, 252, 0.15)')}
                    onMouseLeave={(e) => (e.target.style.background = 'transparent')}
                  >
                    Lumpsum Calculator
                  </Link>
                </div>
              )}
            </div>

            <NavLink to="/contact" style={navLinkStyle}>
              <Mail size={16} />
              Contact
            </NavLink>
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
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '0.88rem'
                }}
              >
                <div
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: 'rgba(187, 134, 252, 0.25)',
                    color: '#bb86fc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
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
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#fff',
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
            borderTop: '1px solid rgba(255,255,255,0.08)',
            marginTop: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            background: '#12121a'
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
          <NavLink to="/contact" onClick={() => setMobileOpen(false)} style={navLinkStyle}>
            <Mail size={18} />
            Contact Us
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
