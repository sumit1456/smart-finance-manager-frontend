import { apiRequest } from './client';

export const expensesApi = {
  getExpenses: async () => {
    return apiRequest('/api/expenses', {
      method: 'GET'
    });
  },

  addExpense: async (amount, category) => {
    return apiRequest('/api/expenses/add', {
      method: 'POST',
      body: { amount, category }
    });
  },

  deleteExpense: async (amount, category) => {
    return apiRequest('/api/expenses/delete', {
      method: 'POST',
      body: { amount, category }
    });
  },

  askAi: async (prompt, expense_data) => {
    return apiRequest('/api/ask_ai', {
      method: 'POST',
      body: { prompt, expense_data }
    });
  }
};
