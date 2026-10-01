import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ExpensePieChart({ expenseData = {}, total = 0 }) {
  const dataValues = [
    expenseData.food || 0,
    expenseData.travel || 0,
    expenseData.entertainment || 0,
    expenseData.shopping || 0,
    expenseData.other || 0
  ];

  const hasData = total > 0;

  const chartData = {
    labels: ['Food', 'Travel', 'Entertainment', 'Shopping', 'Other'],
    datasets: [
      {
        data: hasData ? dataValues : [1, 1, 1, 1, 1],
        backgroundColor: hasData
          ? [
              'rgba(255, 159, 67, 0.85)',
              'rgba(3, 218, 198, 0.85)',
              'rgba(187, 134, 252, 0.85)',
              'rgba(255, 107, 157, 0.85)',
              'rgba(72, 219, 251, 0.85)'
            ]
          : ['#222', '#282828', '#333', '#3a3a3a', '#444'],
        borderColor: '#161622',
        borderWidth: 3,
        hoverOffset: 8
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#a0a3bd',
          font: { family: 'Inter', size: 12 },
          padding: 18,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: '#1b1b28',
        titleColor: '#bb86fc',
        bodyColor: '#fff',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        callbacks: {
          label: function (context) {
            if (!hasData) return ' No expense recorded';
            const value = context.parsed;
            const percentage = Math.round((value / total) * 100);
            return ` ₹${value.toLocaleString('en-IN')} (${percentage}%)`;
          }
        }
      }
    },
    cutout: '70%'
  };

  return (
    <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '4px' }}>Expense Distribution</h3>
        <p style={{ fontSize: '0.84rem', color: '#888b9e' }}>Percentage allocation across categories</p>
      </div>

      <div style={{ position: 'relative', flex: 1, minHeight: '260px' }}>
        <Doughnut data={chartData} options={options} />
        {/* Center Text Overlay */}
        <div
          style={{
            position: 'absolute',
            top: '40%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none'
          }}
        >
          <span style={{ fontSize: '0.75rem', color: '#888b9e', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Total
          </span>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-heading)' }}>
            ₹{Number(total).toLocaleString('en-IN')}
          </div>
        </div>
      </div>
    </div>
  );
}
