import { apiRequest } from './client';

export const contactApi = {
  sendMessage: async ({ name, email, subject, message }) => {
    return apiRequest('/api/contact', {
      method: 'POST',
      body: { name, email, subject, message }
    });
  }
};
