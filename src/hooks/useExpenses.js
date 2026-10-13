import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { expensesApi } from '../api/expenses';

export const EXPENSES_KEY = ['expenses'];

const EMPTY_EXPENSE_DATA = {
  food: 0,
  travel: 0,
  entertainment: 0,
  shopping: 0,
  other: 0
};

/**
 * Cached expenses snapshot shared by the dashboard, analytics and expenses pages.
 * Returns zeroed defaults while loading or on error so consumers never crash.
 */
export function useExpensesQuery() {
  const query = useQuery({
    queryKey: EXPENSES_KEY,
    queryFn: expensesApi.getExpenses
  });

  return {
    ...query,
    expenseData: query.data?.expense_data ?? EMPTY_EXPENSE_DATA,
    total: query.data?.total ?? 0
  };
}

export function useAddExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ amount, category }) => expensesApi.addExpense(amount, category),
    onSuccess: (res) => {
      if (res?.success && res.expense_data) {
        queryClient.setQueryData(EXPENSES_KEY, {
          success: true,
          expense_data: res.expense_data,
          total: res.total
        });
      }
    }
  });
}

export function useDeleteExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ amount, category }) => expensesApi.deleteExpense(amount, category),
    onSuccess: (res) => {
      if (res?.success && res.expense_data) {
        queryClient.setQueryData(EXPENSES_KEY, {
          success: true,
          expense_data: res.expense_data,
          total: res.total
        });
      }
    }
  });
}
