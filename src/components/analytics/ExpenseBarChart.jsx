import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ExpenseBarChart({ expenseData = {} }) {
  const categories = ['Food', 'Travel', 'Entertainment', 'Shopping', 'Other'];
  const values = [
    expenseData.food || 0,
    expenseData.travel || 0,
    expenseData.entertainment || 0,
    expenseData.shopping || 0,
    expenseData.other || 0
  ];

  const chartData = {
    labels: categories,
    datasets: [
      {
        label: 'Spent (₹)',
        data: values,
        backgroundColor: [
          'rgba(255, 159, 67, 0.75)',
          'rgba(3, 218, 198, 0.75)',
          'rgba(187, 134, 252, 0.75)',
          'rgba(255, 107, 157, 0.75)',
          'rgba(72, 219, 251, 0.75)'
        ],
        borderColor: [
          '#ff9f43',
          '#03dac6',
          '#bb86fc',
          '#ff6b9d',
          '#48dbfb'
        ],
        borderWidth: 1.5,
        borderRadius: 8
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: '#1b1b28',
        titleColor: '#bb86fc',
        bodyColor: '#fff',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: function (context) {
            return ` Amount: ₹${Number(context.parsed.y).toLocaleString('en-IN')}`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.04)',
          drawBorder: false
        },
        ticks: {
          color: '#8b8e9f',
          font: { family: 'Inter', size: 11 }
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.06)',
          drawBorder: false
        },
        ticks: {
          color: '#8b8e9f',
          font: { family: 'Inter', size: 11 },
          callback: function (val) {
            return '₹' + val.toLocaleString('en-IN');
          }
        }
      }
    }
  };

  return (
    <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '4px' }}>Category Comparison</h3>
        <p style={{ fontSize: '0.84rem', color: '#888b9e' }}>Comparative spending volume per category</p>
      </div>

      <div style={{ flex: 1, minHeight: '260px' }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
