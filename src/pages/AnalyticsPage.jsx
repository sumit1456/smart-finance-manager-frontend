import React, { useState, useEffect } from 'react';
import { expensesApi } from '../api/expenses';
import ExpensePieChart from '../components/analytics/ExpensePieChart';
import ExpenseBarChart from '../components/analytics/ExpenseBarChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { Link } from 'react-router-dom';
import { PieChart, TrendingUp, Lightbulb, ArrowRight, Bot } from 'lucide-react';

export default function AnalyticsPage() {
  const [expenseData, setExpenseData] = useState({
    food: 0,
    travel: 0,
    entertainment: 0,
    shopping: 0,
    other: 0
  });
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await expensesApi.getExpenses();
        if (res.success && res.expense_data) {
          setExpenseData(res.expense_data);
          setTotal(res.total || 0);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const categories = ['food', 'travel', 'entertainment', 'shopping', 'other'];
  let highestCat = 'food';
  let highestAmount = 0;
  categories.forEach((cat) => {
    if ((expenseData[cat] || 0) > highestAmount) {
      highestAmount = expenseData[cat];
      highestCat = cat;
    }
  });

  return (
    <div className="animate-fade-in">
      <div className="app-container">
        {/* Page Header */}
        <div style={{ marginBottom: '28px' }}>
          <div className="badge badge-purple" style={{ marginBottom: '8px' }}>
            <PieChart size={13} style={{ marginRight: '4px' }} />
            Visual Intelligence
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '4px' }}>
            Spending <span className="text-gradient-purple">Analytics</span> & Trends
          </h1>
          <p style={{ color: '#8b8e9f', fontSize: '0.9rem', margin: 0 }}>
            Analyze expenditure patterns, ratios, and category volumes to optimize your cashflow.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Generating charts..." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Visual Charts Grid */}
            <div className="grid-2">
              <ExpensePieChart expenseData={expenseData} total={total} />
              <ExpenseBarChart expenseData={expenseData} />
            </div>

            {/* Smart Insights Strip */}
            <div
              className="glass-card"
              style={{
                padding: '24px 28px',
                background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.08) 0%, rgba(3, 218, 198, 0.08) 100%)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '20px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(187, 134, 252, 0.2)',
                    color: '#bb86fc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Lightbulb size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '2px' }}>
                    Highest Expense:{' '}
                    <span style={{ color: '#03dac6', textTransform: 'capitalize' }}>{highestCat}</span> (₹{highestAmount.toLocaleString('en-IN')})
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: '#8b8e9f', margin: 0 }}>
                    {total > 0
                      ? `${highestCat.toUpperCase()} accounts for ${Math.round((highestAmount / total) * 100)}% of your total expenditure.`
                      : 'Add your first expense to generate automated distribution insights.'}
                  </p>
                </div>
              </div>

              <Link to="/expenses" className="btn btn-primary" style={{ padding: '10px 18px' }}>
                <Bot size={16} />
                <span>Ask AI for Recommendations</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
