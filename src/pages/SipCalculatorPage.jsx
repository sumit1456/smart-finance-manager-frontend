import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SliderInput from '../components/calculators/SliderInput';
import CalculationSummary from '../components/calculators/CalculationSummary';
import GrowthProjectionChart from '../components/calculators/GrowthProjectionChart';
import { Calculator, ArrowLeft, TrendingUp, Sparkles, HelpCircle } from 'lucide-react';

export default function SipCalculatorPage() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [annualRate, setAnnualRate] = useState(12);
  const [years, setYears] = useState(10);

  // SIP Math Formula
  // M = P * [ (1 + i)^n - 1 ] / i * (1 + i)
  const n = years * 12;
  const i = annualRate / 12 / 100;
  const totalInvested = monthlyInvestment * n;
  
  let maturityValue = 0;
  if (i > 0) {
    maturityValue = Math.round(monthlyInvestment * ((Math.pow(1 + i, n) - 1) / i) * (1 + i));
  } else {
    maturityValue = totalInvested;
  }
  const estReturns = Math.max(maturityValue - totalInvested, 0);

  // Generate Year by Year Compounding Curve
  const yearlyData = [];
  for (let yr = 1; yr <= years; yr++) {
    const yrMonths = yr * 12;
    const yrInvested = monthlyInvestment * yrMonths;
    const yrTotal = i > 0
      ? Math.round(monthlyInvestment * ((Math.pow(1 + i, yrMonths) - 1) / i) * (1 + i))
      : yrInvested;
    yearlyData.push({
      year: yr,
      invested: yrInvested,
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
          <Link to="/calculators/lumpsum" style={{ color: '#03dac6', fontSize: '0.88rem', fontWeight: 600 }}>
            Switch to Lumpsum Calculator →
          </Link>
        </div>

        <div style={{ marginBottom: '28px' }}>
          <div className="badge badge-purple" style={{ marginBottom: '8px' }}>
            <Calculator size={13} style={{ marginRight: '4px' }} />
            Systematic Investment Plan
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
            SIP <span className="text-gradient-purple">Wealth Calculator</span>
          </h1>
          <p style={{ color: '#8b8e9f', fontSize: '0.92rem', margin: 0 }}>
            Calculate the future value of regular monthly investments with the power of compounding.
          </p>
        </div>

        {/* 2-Column Calculator Interface */}
        <div className="grid-2" style={{ marginBottom: '32px' }}>
          {/* Controls Card */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '20px' }}>Investment Parameters</h3>

            <SliderInput
              label="Monthly Investment"
              value={monthlyInvestment}
              onChange={setMonthlyInvestment}
              min={500}
              max={100000}
              step={500}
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
                background: 'rgba(187, 134, 252, 0.08)',
                border: '1px solid rgba(187, 134, 252, 0.2)',
                display: 'flex',
                gap: '10px',
                fontSize: '0.84rem',
                color: '#d1b2fc'
              }}
            >
              <Sparkles size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Compounding Power:</strong> Investing ₹{monthlyInvestment.toLocaleString('en-IN')}/mo at {annualRate}% for {years} years earns you over <strong>₹{estReturns.toLocaleString('en-IN')}</strong> in pure compound returns!
              </div>
            </div>
          </div>

          {/* Results Summary Card */}
          <CalculationSummary
            investedAmount={totalInvested}
            estReturns={estReturns}
            totalValue={maturityValue}
            isSip={true}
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
