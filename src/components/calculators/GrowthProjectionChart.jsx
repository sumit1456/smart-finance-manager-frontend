import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function GrowthProjectionChart({ years = 10, yearlyData = [] }) {
  const labels = yearlyData.map((d) => `Year ${d.year}`);
  const investedData = yearlyData.map((d) => d.invested);
  const totalData = yearlyData.map((d) => d.total);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Total Value (₹)',
        data: totalData,
        borderColor: '#000000',
        backgroundColor: 'rgba(187, 134, 252, 0.18)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#000000',
        pointBorderColor: '#fff',
        pointRadius: 3
      },
      {
        label: 'Invested Amount (₹)',
        data: investedData,
        borderColor: '#000000',
        backgroundColor: 'rgba(3, 218, 198, 0.1)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#000000',
        pointBorderColor: '#fff',
        pointRadius: 3
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#525252',
          font: { family: 'Inter', size: 12 },
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: '#ffffff',
        titleColor: '#000000',
        bodyColor: '#fff',
        borderColor: '#e5e5e5',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ₹${Number(ctx.parsed.y).toLocaleString('en-IN')}`
        }
      }
    },
    scales: {
      x: {
        grid: { color: '#f7f7f7' },
        ticks: { color: '#525252', font: { family: 'Inter', size: 11 } }
      },
      y: {
        grid: { color: '#e5e5e5' },
        ticks: {
          color: '#525252',
          font: { family: 'Inter', size: 11 },
          callback: (v) => '₹' + v.toLocaleString('en-IN')
        }
      }
    }
  };

  return (
    <div className="glass-card" style={{ padding: '24px', height: '100%' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Growth Trajectory</h3>
        <p style={{ fontSize: '0.84rem', color: '#525252' }}>Year-by-year compounding projection</p>
      </div>
      <div style={{ height: '280px' }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
