import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const checkAuth = async () => {
    try {
      setLoading(true);
      const data = await authApi.getMe();
      if (data.authenticated && data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authApi.login(email, password);
      if (data.success && data.user) {
        setUser(data.user);
        showToast(`Welcome back, ${data.user.fname}!`, 'success');
        return { success: true };
      }
      return { success: false, error: data.error || 'Login failed' };
    } catch (err) {
      if (err.require_otp) {
        showToast(err.message || 'Please verify your email address.', 'warning');
        return { success: false, require_otp: true, email: err.email, error: err.message };
      }
      showToast(err.message || 'Login failed', 'error');
      return { success: false, error: err.message };
    }
  };

  const signup = async (userData) => {
    try {
      const data = await authApi.signup(userData);
      if (data.require_otp) {
        showToast(data.message || 'Verification code sent to your email!', 'info');
        return { success: true, require_otp: true, email: data.email, message: data.message };
      }
      if (data.success && data.user) {
        setUser(data.user);
        showToast(`Account created! Welcome, ${data.user.fname}!`, 'success');
        return { success: true };
      }
      return { success: false, error: data.error || 'Signup failed' };
    } catch (err) {
      showToast(err.message || 'Signup failed', 'error');
      return { success: false, error: err.message };
    }
  };

  const verifyOtp = async (email, otp) => {
    try {
      const data = await authApi.verifyOtp(email, otp);
      if (data.success && data.user) {
        setUser(data.user);
        showToast(`Email verified! Welcome, ${data.user.fname}!`, 'success');
        return { success: true, user: data.user };
      }
      return { success: false, error: data.error || 'Verification failed' };
    } catch (err) {
      showToast(err.message || 'Verification failed', 'error');
      return { success: false, error: err.message };
    }
  };

  const resendOtp = async (email) => {
    try {
      const data = await authApi.resendOtp(email);
      if (data.success) {
        showToast(data.message || 'New verification code sent!', 'info');
        return { success: true, message: data.message };
      }
      return { success: false, error: data.error || 'Failed to resend code' };
    } catch (err) {
      showToast(err.message || 'Failed to resend code', 'error');
      return { success: false, error: err.message };
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
      setUser(null);
      showToast('Logged out successfully', 'info');
    } catch (err) {
      setUser(null);
    }
  };

  const deleteAccount = async () => {
    try {
      const data = await authApi.deleteAccount();
      if (data.success) {
        setUser(null);
        showToast('Your account has been deleted.', 'info');
        return { success: true };
      }
      return { success: false, error: data.error };
    } catch (err) {
      showToast(err.message || 'Failed to delete account', 'error');
      return { success: false, error: err.message };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        signup,
        verifyOtp,
        resendOtp,
        logout,
        deleteAccount,
        checkAuth,
        toast,
        showToast,
        setToast
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
