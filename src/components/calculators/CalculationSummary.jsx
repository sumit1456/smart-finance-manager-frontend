import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Sparkles, TrendingUp, DollarSign } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CalculationSummary({
  investedAmount = 0,
  estReturns = 0,
  totalValue = 0,
  isSip = true
}) {
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const chartData = {
    labels: ['Invested Amount', 'Estimated Returns'],
    datasets: [
      {
        data: [investedAmount, Math.max(estReturns, 0)],
        backgroundColor: ['rgba(3, 218, 198, 0.85)', 'rgba(187, 134, 252, 0.85)'],
        borderColor: '#161622',
        borderWidth: 2
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1b1b28',
        padding: 10,
        callbacks: {
          label: (ctx) => ` ₹${Number(ctx.parsed).toLocaleString('en-IN')}`
        }
      }
    },
    cutout: '75%'
  };

  return (
    <div
      className="glass-card"
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        border: '1px solid rgba(187, 134, 252, 0.2)'
      }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Projected Wealth</h3>
          <button
            onClick={triggerConfetti}
            className="btn btn-ghost btn-sm"
            title="Celebrate Milestones!"
            style={{ color: '#bb86fc', padding: '4px 8px' }}
          >
            <Sparkles size={16} />
          </button>
        </div>

        {/* Small Doughnut visual */}
        <div style={{ position: 'relative', height: '140px', marginBottom: '20px' }}>
          <Doughnut data={chartData} options={chartOptions} />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}
          >
            <TrendingUp size={20} color="#03dac6" />
          </div>
        </div>

        {/* Summary Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 14px',
              borderRadius: '10px',
              background: 'rgba(3, 218, 198, 0.08)',
              border: '1px solid rgba(3, 218, 198, 0.2)'
            }}
          >
            <span style={{ fontSize: '0.88rem', color: '#9df3ea' }}>Total Invested</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#03dac6' }}>
              ₹{Number(investedAmount).toLocaleString('en-IN')}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 14px',
              borderRadius: '10px',
              background: 'rgba(187, 134, 252, 0.08)',
              border: '1px solid rgba(187, 134, 252, 0.2)'
            }}
          >
            <span style={{ fontSize: '0.88rem', color: '#ddbdfc' }}>Estimated Returns</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#bb86fc' }}>
              ₹{Number(estReturns).toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

      {/* Total Maturity Value */}
      <div
        style={{
          marginTop: '24px',
          padding: '18px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, rgba(187, 134, 252, 0.2) 0%, rgba(3, 218, 198, 0.2) 100%)',
          border: '1px solid rgba(187, 134, 252, 0.4)',
          textAlign: 'center'
        }}
      >
        <span style={{ fontSize: '0.8rem', color: '#d0d3e5', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
          Total Expected Maturity Value
        </span>
        <div
          style={{
            fontSize: '1.9rem',
            fontWeight: 800,
            color: '#fff',
            fontFamily: 'var(--font-heading)',
            marginTop: '4px',
            textShadow: '0 2px 10px rgba(187, 134, 252, 0.5)'
          }}
        >
          ₹{Number(totalValue).toLocaleString('en-IN')}
        </div>
      </div>
    </div>
  );
}
