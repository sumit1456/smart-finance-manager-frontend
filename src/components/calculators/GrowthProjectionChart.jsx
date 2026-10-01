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
        borderColor: '#bb86fc',
        backgroundColor: 'rgba(187, 134, 252, 0.18)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#bb86fc',
        pointBorderColor: '#fff',
        pointRadius: 3
      },
      {
        label: 'Invested Amount (₹)',
        data: investedData,
        borderColor: '#03dac6',
        backgroundColor: 'rgba(3, 218, 198, 0.1)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#03dac6',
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
          color: '#a0a3bd',
          font: { family: 'Inter', size: 12 },
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: '#1b1b28',
        titleColor: '#bb86fc',
        bodyColor: '#fff',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ₹${Number(ctx.parsed.y).toLocaleString('en-IN')}`
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.04)' },
        ticks: { color: '#8b8e9f', font: { family: 'Inter', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.06)' },
        ticks: {
          color: '#8b8e9f',
          font: { family: 'Inter', size: 11 },
          callback: (v) => '₹' + v.toLocaleString('en-IN')
        }
      }
    }
  };

  return (
    <div className="glass-card" style={{ padding: '24px', height: '100%' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '4px' }}>Growth Trajectory</h3>
        <p style={{ fontSize: '0.84rem', color: '#888b9e' }}>Year-by-year compounding projection</p>
      </div>
      <div style={{ height: '280px' }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
