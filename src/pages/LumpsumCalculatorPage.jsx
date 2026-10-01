import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SliderInput from '../components/calculators/SliderInput';
import CalculationSummary from '../components/calculators/CalculationSummary';
import GrowthProjectionChart from '../components/calculators/GrowthProjectionChart';
import { Calculator, ArrowLeft, TrendingUp, Sparkles } from 'lucide-react';

export default function LumpsumCalculatorPage() {
  const [investment, setInvestment] = useState(25000);
  const [annualRate, setAnnualRate] = useState(12);
  const [years, setYears] = useState(10);

  // Lumpsum Math Formula
  // M = P * (1 + r/100)^t
  const r = annualRate / 100;
  const totalInvested = investment;
  const maturityValue = Math.round(investment * Math.pow(1 + r, years));
  const estReturns = Math.max(maturityValue - totalInvested, 0);

  // Generate Year by Year Compounding Curve
  const yearlyData = [];
  for (let yr = 1; yr <= years; yr++) {
    const yrTotal = Math.round(investment * Math.pow(1 + r, yr));
    yearlyData.push({
      year: yr,
      invested: totalInvested,
      total: yrTotal
    });
  }

  return (
    <div className="animate-fade-in">
      <div className="app-container">
        {/* Navigation & Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <Link to="/dashboard" className="btn btn-outline btn-sm">
            <ArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </Link>
          <Link to="/calculators/sip" style={{ color: '#bb86fc', fontSize: '0.88rem', fontWeight: 600 }}>
            Switch to SIP Calculator →
          </Link>
        </div>

        <div style={{ marginBottom: '28px' }}>
          <div className="badge badge-cyan" style={{ marginBottom: '8px' }}>
            <Calculator size={13} style={{ marginRight: '4px' }} />
            One-Time Lump Sum
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
            Lumpsum <span className="text-gradient-cyan">Wealth Calculator</span>
          </h1>
          <p style={{ color: '#8b8e9f', fontSize: '0.92rem', margin: 0 }}>
            Calculate the long-term compounding maturity value of a one-time single investment.
          </p>
        </div>

        {/* 2-Column Calculator Interface */}
        <div className="grid-2" style={{ marginBottom: '32px' }}>
          {/* Controls Card */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '20px' }}>Investment Parameters</h3>

            <SliderInput
              label="Total One-Time Investment"
              value={investment}
              onChange={setInvestment}
              min={1000}
              max={1000000}
              step={1000}
              prefix="₹"
            />

            <SliderInput
              label="Expected Return Rate (p.a.)"
              value={annualRate}
              onChange={setAnnualRate}
              min={1}
              max={30}
              step={0.5}
              suffix="%"
            />

            <SliderInput
              label="Time Horizon (Tenure)"
              value={years}
              onChange={setYears}
              min={1}
              max={40}
              step={1}
              suffix=" Yr"
            />

            {/* Micro tip */}
            <div
              style={{
                marginTop: '20px',
                padding: '14px 16px',
                borderRadius: '12px',
                background: 'rgba(3, 218, 198, 0.08)',
                border: '1px solid rgba(3, 218, 198, 0.2)',
                display: 'flex',
                gap: '10px',
                fontSize: '0.84rem',
                color: '#95ede5'
              }}
            >
              <Sparkles size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Lumpsum Growth:</strong> A single deposit of ₹{investment.toLocaleString('en-IN')} grows into <strong>₹{maturityValue.toLocaleString('en-IN')}</strong> in {years} years at {annualRate}% annual return.
              </div>
            </div>
          </div>

          {/* Results Summary Card */}
          <CalculationSummary
            investedAmount={totalInvested}
            estReturns={estReturns}
            totalValue={maturityValue}
            isSip={false}
          />
        </div>

        {/* Growth Projection Chart */}
        <div style={{ marginBottom: '40px' }}>
          <GrowthProjectionChart years={years} yearlyData={yearlyData} />
        </div>
      </div>
    </div>
  );
}
