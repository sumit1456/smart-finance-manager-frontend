import { apiRequest } from './client';

export const authApi = {
  login: async (email, password) => {
    return apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password }
    });
  },

  signup: async ({ fname, lname, email, password, confirm_password }) => {
    return apiRequest('/api/auth/signup', {
      method: 'POST',
      body: { fname, lname, email, password, confirm_password }
    });
  },

  verifyOtp: async (email, otp) => {
    return apiRequest('/api/auth/verify-otp', {
      method: 'POST',
      body: { email, otp }
    });
  },

  resendOtp: async (email) => {
    return apiRequest('/api/auth/resend-otp', {
      method: 'POST',
      body: { email }
    });
  },

  logout: async () => {
    return apiRequest('/api/auth/logout', {
      method: 'POST'
    });
  },

  getMe: async () => {
    return apiRequest('/api/auth/me', {
      method: 'GET'
    });
  },

  getProfile: async () => {
    return apiRequest('/api/profile', {
      method: 'GET'
    });
  },

  deleteAccount: async () => {
    return apiRequest('/api/delete_account', {
      method: 'DELETE'
    });
  }
};
