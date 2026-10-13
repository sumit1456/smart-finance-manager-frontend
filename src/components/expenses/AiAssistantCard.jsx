import React, { useState, useRef, useEffect } from 'react';
import { useAiChat } from '../../hooks/useAiChat';
import {
  Sparkles, Send, Bot, Copy, Check, Lightbulb, Loader2,
  ShieldCheck, AlertTriangle, AlertOctagon, TrendingDown,
  CheckCircle2, ArrowRight, ArrowDown, Zap, Target, User, RotateCcw
} from 'lucide-react';

export default function AiAssistantCard({ expenseData = {} }) {
  const [prompt, setPrompt] = useState('');
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [atBottom, setAtBottom] = useState(true);
  const threadRef = useRef(null);
  const inputRef = useRef(null);
  const { messages, loading, ask, clearChat: clearChatCache } = useAiChat();

  const PROMPT_SUGGESTIONS = [
    'Analyze my current spending breakdown',
    'How can I save 20% on my highest expense?',
    'Create a 50/30/20 budget recommendation',
    'What are risks in my current spending habits?',
    'Give me 3 money-saving tips for this month',
    'Which category should I cut down first?'
  ];

  const scrollThreadToBottom = (behavior = 'smooth') => {
    const el = threadRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
  };

  const handleThreadScroll = () => {
    const el = threadRef.current;
    if (!el) return;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 64;
    setAtBottom((prev) => (prev === nearBottom ? prev : nearBottom));
  };

  useEffect(() => {
    if (!atBottom) return;
    const id = requestAnimationFrame(() => {
      scrollThreadToBottom(messages.length <= 1 ? 'auto' : 'smooth');
    });
    return () => cancelAnimationFrame(id);
  }, [messages, loading, atBottom]);

  // Clicking a suggestion only fills the input — does NOT auto-submit
  const handleSuggestionClick = (text) => {
    setPrompt(text);
    inputRef.current?.focus();
  };

  const handleAsk = async (e) => {
    if (e) e.preventDefault();
    const query = prompt.trim();
    if (!query || loading) return;

    setPrompt('');
    setAtBottom(true);
    await ask(query, expenseData);
  };

  const copyMessage = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2500);
  };

  const clearChat = () => {
    clearChatCache();
    setPrompt('');
    setAtBottom(true);
  };


  const getRiskBadge = (risk = '') => {
    const r = (risk || '').toLowerCase();
    if (r.includes('low'))
      return { bg: 'rgba(3,218,198,0.15)', border: 'rgba(3,218,198,0.4)', color: '#03dac6', icon: <ShieldCheck size={13} />, label: 'Low Risk' };
    if (r.includes('high'))
      return { bg: 'rgba(207,102,121,0.18)', border: 'rgba(207,102,121,0.45)', color: '#cf6679', icon: <AlertOctagon size={13} />, label: 'High Spending Risk' };
    return { bg: 'rgba(253,203,110,0.15)', border: 'rgba(253,203,110,0.4)', color: '#fdcb6e', icon: <AlertTriangle size={13} />, label: 'Moderate Risk' };
  };

  const renderStructured = (structured) => {
    const riskInfo = structured?.risk_level ? getRiskBadge(structured.risk_level) : null;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
        {riskInfo && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            background: riskInfo.bg, border: `1px solid ${riskInfo.border}`,
            color: riskInfo.color, padding: '3px 10px', borderRadius: '20px',
            fontSize: '0.7rem', fontWeight: 700, width: 'fit-content'
          }}>
            {riskInfo.icon} {riskInfo.label}
          </span>
        )}

        {structured.summary && (
          <div style={{
            background: 'linear-gradient(135deg,rgba(187,134,252,0.08),rgba(3,218,198,0.04))',
            border: '1px solid rgba(187,134,252,0.2)', borderRadius: '10px',
            padding: '10px 13px', display: 'flex', gap: '9px', alignItems: 'flex-start'
          }}>
            <Zap size={15} color="#bb86fc" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.67rem', color: '#bb86fc', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '3px' }}>Summary</div>
              <div style={{ color: '#fff', fontSize: '0.86rem', lineHeight: '1.5' }}>{structured.summary}</div>
            </div>
          </div>
        )}

        {structured.spending_assessment && (
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', padding: '10px 13px' }}>
            <div style={{ fontSize: '0.67rem', color: '#9aa0b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Target size={12} color="#03dac6" /> Spending Assessment
            </div>
            <p style={{ margin: 0, color: '#d0d3e2', fontSize: '0.84rem', lineHeight: '1.55' }}>{structured.spending_assessment}</p>
          </div>
        )}

        {structured.actionable_tips?.length > 0 && (
          <div>
            <div style={{ fontSize: '0.67rem', color: '#03dac6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '7px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <TrendingDown size={12} /> Action Steps
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {structured.actionable_tips.map((tip, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '9px', padding: '9px 11px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '3px' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#fff' }}>{i + 1}. {tip.title}</span>
                    {tip.category && (
                      <span style={{ fontSize: '0.64rem', background: 'rgba(187,134,252,0.15)', color: '#bb86fc', padding: '2px 7px', borderRadius: '5px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                        {tip.category}
                      </span>
                    )}
                  </div>
                  {tip.estimated_monthly_savings && (
                    <div style={{ fontSize: '0.72rem', color: '#03dac6', fontWeight: 600, marginBottom: '3px' }}>
                      💰 {tip.estimated_monthly_savings}
                    </div>
                  )}
                  <p style={{ margin: 0, fontSize: '0.81rem', color: '#a6a9be', lineHeight: '1.45' }}>{tip.advice}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {structured.key_takeaways?.length > 0 && (
          <div style={{ background: 'rgba(3,218,198,0.03)', border: '1px solid rgba(3,218,198,0.15)', borderRadius: '10px', padding: '10px 13px' }}>
            <div style={{ fontSize: '0.67rem', color: '#03dac6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <CheckCircle2 size={12} /> Key Takeaways
            </div>
            {structured.key_takeaways.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.82rem', color: '#d5d8e8', marginBottom: '4px' }}>
                <ArrowRight size={11} color="#03dac6" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{t}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="glass-card"
      style={{
        padding: '24px',
        border: '1px solid rgba(187,134,252,0.25)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Ambient Glow */}
      <div style={{
        position: 'absolute', top: '-40px', right: '-40px',
        width: '160px', height: '160px', borderRadius: '50%',
        background: 'rgba(187,134,252,0.12)', filter: 'blur(50px)', pointerEvents: 'none'
      }} />

      {/* ── Header ─────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '12px',
            background: 'linear-gradient(135deg,rgba(187,134,252,0.3),rgba(3,218,198,0.3))',
            border: '1px solid rgba(187,134,252,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bb86fc'
          }}>
            <Bot size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              Gemini Financial Advisor
              <span className="badge badge-purple" style={{ fontSize: '0.62rem' }}>AI Powered</span>
            </h3>
            <p style={{ fontSize: '0.78rem', color: '#888b9e', margin: 0 }}>Ask me anything about your finances</p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            onClick={clearChat}
            title="Clear conversation"
            style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px', padding: '6px 10px', color: '#8b8e9f',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
              fontSize: '0.74rem', transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(207,102,121,0.1)'; e.currentTarget.style.borderColor = 'rgba(207,102,121,0.3)'; e.currentTarget.style.color = '#cf6679'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#8b8e9f'; }}
          >
            <RotateCcw size={13} /> Clear chat
          </button>
        )}
      </div>

      {/* ── Chat Thread ─────────────────────────── */}
      {messages.length > 0 && (
        <div
          ref={threadRef}
          onScroll={handleThreadScroll}
          style={{
            maxHeight: '420px', overflowY: 'auto',
            display: 'flex', flexDirection: 'column', gap: '14px',
            marginBottom: '16px', paddingRight: '4px',
            overscrollBehavior: 'contain',
            scrollbarWidth: 'thin', scrollbarColor: 'rgba(187,134,252,0.2) transparent'
          }}
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                gap: '10px', alignItems: 'flex-start',
                animation: 'fadeIn 0.25s ease-out'
              }}
            >
              {/* Avatar */}
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                background: msg.role === 'user'
                  ? 'linear-gradient(135deg,#bb86fc,#8a4fff)'
                  : 'linear-gradient(135deg,rgba(3,218,198,0.3),rgba(187,134,252,0.3))',
                border: msg.role === 'user' ? '1px solid rgba(187,134,252,0.5)' : '1px solid rgba(3,218,198,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: msg.role === 'user' ? '#fff' : '#03dac6'
              }}>
                {msg.role === 'user' ? <User size={15} /> : <Bot size={15} />}
              </div>

              {/* Bubble */}
              <div style={{
                maxWidth: '82%',
                background: msg.role === 'user'
                  ? 'linear-gradient(135deg,rgba(187,134,252,0.18),rgba(138,79,255,0.12))'
                  : 'rgba(12,13,20,0.85)',
                border: msg.role === 'user' ? '1px solid rgba(187,134,252,0.3)' : '1px solid rgba(255,255,255,0.07)',
                borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                padding: '11px 14px'
              }}>
                {msg.role === 'user' ? (
                  <p style={{ margin: 0, color: '#e8e2f8', fontSize: '0.88rem', lineHeight: '1.5' }}>{msg.text}</p>
                ) : (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.66rem', color: '#03dac6', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        Financial Assessment
                      </span>
                      <button
                        onClick={() => copyMessage(msg.text, idx)}
                        style={{ background: 'none', border: 'none', color: copiedIdx === idx ? '#03dac6' : '#5a5e72', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.69rem', padding: '2px 4px' }}
                        title="Copy"
                      >
                        {copiedIdx === idx ? <Check size={11} /> : <Copy size={11} />}
                        {copiedIdx === idx ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    {msg.structured
                      ? renderStructured(msg.structured)
                      : <p style={{ margin: 0, color: '#e2e4ee', fontSize: '0.87rem', lineHeight: '1.6', whiteSpace: 'pre-line' }}>{msg.text}</p>
                    }
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', animation: 'fadeIn 0.25s ease-out' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg,rgba(3,218,198,0.3),rgba(187,134,252,0.3))',
                border: '1px solid rgba(3,218,198,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#03dac6'
              }}>
                <Bot size={15} />
              </div>
              <div style={{
                background: 'rgba(12,13,20,0.85)', border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '18px 18px 18px 4px', padding: '13px 16px',
                display: 'flex', alignItems: 'center', gap: '10px'
              }}>
                <Sparkles size={15} color="#bb86fc" className="animate-spin" />
                <span style={{ color: '#888b9e', fontSize: '0.84rem' }}>Analyzing your finances…</span>
              </div>
            </div>
          )}

          {!atBottom && (
            <button
              type="button"
              onClick={() => { setAtBottom(true); scrollThreadToBottom(); }}
              style={{
                position: 'sticky', bottom: '4px', alignSelf: 'center',
                display: 'flex', alignItems: 'center', gap: '5px',
                background: 'rgba(22,22,34,0.95)', border: '1px solid rgba(187,134,252,0.4)',
                color: '#bb86fc', borderRadius: '20px', padding: '5px 12px',
                fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 6px 18px rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)',
                zIndex: 2
              }}
            >
              <ArrowDown size={13} /> Jump to latest
            </button>
          )}
        </div>
      )}

      {/* ── Suggestion Chips ─────────────────────── */}
      <div style={{ marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.71rem', color: '#bb86fc', marginBottom: '8px', fontWeight: 600 }}>
          <Lightbulb size={12} />
          <span>SUGGESTIONS — click to fill</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
          {PROMPT_SUGGESTIONS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSuggestionClick(item)}
              style={{
                background: 'rgba(187,134,252,0.06)',
                border: '1px dashed rgba(187,134,252,0.25)',
                borderRadius: '20px', padding: '5px 13px',
                color: '#a89eca', fontSize: '0.75rem',
                cursor: 'pointer', transition: 'all 0.2s', lineHeight: '1.4'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(187,134,252,0.15)'; e.currentTarget.style.borderColor = 'rgba(187,134,252,0.5)'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(187,134,252,0.06)'; e.currentTarget.style.borderColor = 'rgba(187,134,252,0.25)'; e.currentTarget.style.color = '#a89eca'; }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* ── Input Bar ───────────────────────────── */}
      <form onSubmit={handleAsk} style={{ display: 'flex', gap: '10px' }}>
        <input
          ref={inputRef}
          type="text"
          className="form-input"
          placeholder="Ask anything about your expenses, budgets, or investments…"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={loading}
          style={{ flex: 1 }}
        />
        <button
          type="submit"
          className="btn btn-secondary"
          disabled={loading || !prompt.trim()}
          style={{ padding: '0 20px', whiteSpace: 'nowrap' }}
        >
          {loading ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
          <span>Send</span>
        </button>
      </form>
    </div>
  );
}
