import React, { useState, useEffect, useRef } from 'react';
import { useExpensesQuery, useAddExpense, useDeleteExpense } from '../hooks/useExpenses';
import { useAuth } from '../context/AuthContext';
import CategoryBreakdown from '../components/expenses/CategoryBreakdown';
import AddExpenseModal from '../components/expenses/AddExpenseModal';
import DeleteExpenseModal from '../components/expenses/DeleteExpenseModal';
import AiAssistantCard from '../components/expenses/AiAssistantCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { PlusCircle, MinusCircle } from 'lucide-react';

export default function ExpensesPage() {
  const { showToast } = useAuth();
  const { expenseData, total, isLoading, error } = useExpensesQuery();
  const addExpense = useAddExpense();
  const deleteExpense = useDeleteExpense();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const errorShownRef = useRef(false);
  useEffect(() => {
    if (error && !errorShownRef.current) {
      errorShownRef.current = true;
      showToast(error.message || 'Failed to load expenses', 'error');
    }
  }, [error, showToast]);

  const handleAddExpense = async (amount, category) => {
    const res = await addExpense.mutateAsync({ amount, category });
    if (res.success) {
      showToast(res.message || 'Expense added successfully!', 'success');
    }
  };

  const handleDeleteExpense = async (amount, category) => {
    const res = await deleteExpense.mutateAsync({ amount, category });
    if (res.success) {
      showToast(res.message || 'Expense deducted successfully!', 'info');
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="app-container">
        {/* Page Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '28px'
          }}
        >
          <div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '4px' }}>
              Expense Tracker & <span className="text-gradient-purple">AI Coach</span>
            </h1>
            <p style={{ color: '#525252', fontSize: '0.9rem', margin: 0 }}>
              Record transactions, manage category balances, and receive Gemini financial insights.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => setAddModalOpen(true)}
              className="btn btn-primary"
            >
              <PlusCircle size={18} />
              <span>Add Expense</span>
            </button>
            <button
              onClick={() => setDeleteModalOpen(true)}
              className="btn btn-danger"
              disabled={total <= 0}
            >
              <MinusCircle size={18} />
              <span>Deduct / Refund</span>
            </button>
          </div>
        </div>

        {isLoading ? (
          <LoadingSpinner text="Fetching financial records..." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Category Breakdown */}
            <CategoryBreakdown expenseData={expenseData} total={total} />

            {/* AI Advisor Card */}
            <AiAssistantCard expenseData={expenseData} />
          </div>
        )}
      </div>

      {/* Modals */}
      <AddExpenseModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAddSuccess={handleAddExpense}
      />
      <DeleteExpenseModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onDeleteSuccess={handleDeleteExpense}
        expenseData={expenseData}
      />
    </div>
  );
}
