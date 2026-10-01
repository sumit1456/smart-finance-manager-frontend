import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { expensesApi } from '../api/expenses';
import StatCard from '../components/common/StatCard';
import AddExpenseModal from '../components/expenses/AddExpenseModal';
import CategoryBreakdown from '../components/expenses/CategoryBreakdown';
import ExpensePieChart from '../components/analytics/ExpensePieChart';
import {
  Wallet,
  TrendingUp,
  Receipt,
  Sparkles,
  Calculator,
  PieChart,
  PlusCircle,
  ArrowUpRight,
  ShieldAlert,
  Bot
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [expenseData, setExpenseData] = useState({
    food: 0,
    travel: 0,
    entertainment: 0,
    shopping: 0,
    other: 0
  });
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await expensesApi.getExpenses();
      if (res.success && res.expense_data) {
        setExpenseData(res.expense_data);
        setTotal(res.total || 0);
      }
    } catch (err) {
      console.error('Error fetching expenses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAddExpense = async (amount, category) => {
    const res = await expensesApi.addExpense(amount, category);
    if (res.success) {
      setExpenseData(res.expense_data);
      setTotal(res.total);
    }
  };

  // Find top spending category
  const categories = ['food', 'travel', 'entertainment', 'shopping', 'other'];
  let topCategory = 'None';
  let topAmount = 0;
  categories.forEach((cat) => {
    if ((expenseData[cat] || 0) > topAmount) {
      topAmount = expenseData[cat];
      topCategory = cat.charAt(0).toUpperCase() + cat.slice(1);
    }
  });

  return (
    <div className="animate-fade-in">
      <div className="app-container">
        {/* Top Welcome Header */}
        <div
          className="glass-card"
          style={{
            padding: '28px 32px',
            marginBottom: '28px',
            background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.12) 0%, rgba(3, 218, 198, 0.08) 100%)',
            border: '1px solid rgba(187, 134, 252, 0.25)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px'
          }}
        >
          <div>
            <div className="badge badge-purple" style={{ marginBottom: '8px' }}>
              <Sparkles size={13} style={{ marginRight: '4px' }} />
              Live Financial Overview
            </div>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '4px', fontWeight: 800 }}>
              Welcome back, <span className="text-gradient-purple">{user?.fname || 'Explorer'}</span>!
            </h1>
            <p style={{ color: '#9598a6', fontSize: '0.92rem', margin: 0 }}>
              Here is your active financial standing, spending distribution, and wealth growth tools.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setAddModalOpen(true)}
              className="btn btn-primary"
              style={{ padding: '10px 18px' }}
            >
              <PlusCircle size={18} />
              <span>Add Expense</span>
            </button>
            <Link to="/expenses" className="btn btn-outline" style={{ padding: '10px 18px' }}>
              <Receipt size={18} />
              <span>Manage & AI</span>
            </Link>
          </div>
        </div>

        {/* 4 Key Stat Cards */}
        <div className="grid-4" style={{ marginBottom: '28px' }}>
          <StatCard
            title="Total Expenditure"
            value={`₹${total.toLocaleString('en-IN')}`}
            subtitle="Current cycle spending"
            icon={Wallet}
            color="#bb86fc"
            glowColor="rgba(187, 134, 252, 0.3)"
          />
          <StatCard
            title="Top Spend Category"
            value={topCategory}
            subtitle={topAmount > 0 ? `₹${topAmount.toLocaleString('en-IN')} allocated` : 'No expenses recorded'}
            icon={TrendingUp}
            color="#ff9f43"
            glowColor="rgba(255, 159, 67, 0.3)"
          />
          <StatCard
            title="AI Financial Advisor"
            value="Active & Ready"
            subtitle="Gemini AI ready to audit"
            icon={Bot}
            color="#03dac6"
            glowColor="rgba(3, 218, 198, 0.3)"
          />
          <StatCard
            title="Wealth Planning"
            value="SIP & Lumpsum"
            subtitle="Interactive calculators"
            icon={Calculator}
            color="#48dbfb"
            glowColor="rgba(72, 219, 251, 0.3)"
          />
        </div>

        {/* 2-Column Analytics & Category Breakdown */}
        <div className="grid-2" style={{ marginBottom: '28px' }}>
          <CategoryBreakdown expenseData={expenseData} total={total} />
          <ExpensePieChart expenseData={expenseData} total={total} />
        </div>

        {/* Quick Launchpad & Calculators Section */}
        <div className="grid-2" style={{ marginBottom: '40px' }}>
          {/* Calculators Card */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'rgba(187, 134, 252, 0.15)',
                  color: '#bb86fc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Calculator size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: '#fff', margin: 0 }}>Wealth & Investment Calculators</h3>
            </div>
            <p style={{ color: '#888b9e', fontSize: '0.88rem', marginBottom: '20px', lineHeight: 1.55 }}>
              Plan compounding returns on mutual funds, stocks, and fixed deposits with live trajectory visualizers.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <Link
                to="/calculators/sip"
                className="btn btn-outline"
                style={{ justifyContent: 'space-between', padding: '14px' }}
              >
                <span>SIP Calculator</span>
                <ArrowUpRight size={16} color="#bb86fc" />
              </Link>
              <Link
                to="/calculators/lumpsum"
                className="btn btn-outline"
                style={{ justifyContent: 'space-between', padding: '14px' }}
              >
                <span>Lumpsum Calculator</span>
                <ArrowUpRight size={16} color="#03dac6" />
              </Link>
            </div>
          </div>

          {/* AI Advisor Shortcut */}
          <div
            className="glass-card"
            style={{
              padding: '28px',
              border: '1px solid rgba(3, 218, 198, 0.25)',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'rgba(3, 218, 198, 0.15)',
                  color: '#03dac6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Sparkles size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: '#fff', margin: 0 }}>Ask Gemini AI Advisor</h3>
            </div>
            <p style={{ color: '#888b9e', fontSize: '0.88rem', marginBottom: '20px', lineHeight: 1.55 }}>
              Get instant budget audits, identify excessive spending patterns, and receive actionable 50/30/20 tips.
            </p>
            <Link
              to="/expenses"
              className="btn btn-secondary btn-full"
              style={{ height: '46px' }}
            >
              <Bot size={18} />
              <span>Open AI Financial Coach</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Add Expense Modal */}
      <AddExpenseModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAddSuccess={handleAddExpense}
      />
    </div>
  );
}
