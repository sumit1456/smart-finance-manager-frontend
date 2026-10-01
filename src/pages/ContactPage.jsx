import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { contactApi } from '../api/contact';
import { Mail, Send, CheckCircle2, MessageSquare, Clock, ShieldCheck, Loader2 } from 'lucide-react';

export default function ContactPage() {
  const { user, showToast } = useAuth();
  const [formData, setFormData] = useState({
    name: user ? `${user.fname} ${user.lname}`.trim() : '',
    email: user?.email || '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showToast('Please fill out all fields.', 'error');
      return;
    }

    try {
      setLoading(true);
      const res = await contactApi.sendMessage(formData);
      if (res.success) {
        setSubmitted(true);
        showToast(res.message || 'Message delivered successfully!', 'success');
        setFormData({ ...formData, subject: '', message: '' });
      } else {
        showToast(res.error || 'Failed to send message', 'error');
      }
    } catch (err) {
      showToast(err.message || 'Error transmitting message', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="app-container" style={{ maxWidth: '960px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div className="badge badge-purple" style={{ marginBottom: '8px' }}>
            <Mail size={13} style={{ marginRight: '4px' }} />
            Direct Support & Feedback
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
            Get in <span className="text-gradient-purple">Touch</span>
          </h1>
          <p style={{ color: '#8b8e9f', fontSize: '0.92rem', margin: 0 }}>
            Have a question, feedback, or need assistance? Drop us a message anytime.
          </p>
        </div>

        <div className="grid-2">
          {/* Contact Details Card */}
          <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '8px' }}>We're Here to Help</h3>
              <p style={{ color: '#8b8e9f', fontSize: '0.88rem', lineHeight: 1.6 }}>
                Our financial engineering and customer success team is dedicated to giving you a seamless experience.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'rgba(187, 134, 252, 0.15)',
                    color: '#bb86fc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Mail size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.92rem' }}>Direct Email</div>
                  <div style={{ color: '#8b8e9f', fontSize: '0.84rem' }}>support@smartfinancemanager.ai</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'rgba(3, 218, 198, 0.15)',
                    color: '#03dac6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Clock size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.92rem' }}>Response SLA</div>
                  <div style={{ color: '#8b8e9f', fontSize: '0.84rem' }}>Within 24 business hours</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'rgba(255, 159, 67, 0.15)',
                    color: '#ff9f43',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.92rem' }}>Privacy Protected</div>
                  <div style={{ color: '#8b8e9f', fontSize: '0.84rem' }}>Your data and messages are strictly confidential</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="glass-card" style={{ padding: '32px' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '30px 10px' }}>
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '50%',
                    background: 'rgba(3, 218, 198, 0.2)',
                    color: '#03dac6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px'
                  }}
                >
                  <CheckCircle2 size={30} />
                </div>
                <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '8px' }}>Message Received!</h3>
                <p style={{ color: '#8b8e9f', fontSize: '0.88rem', marginBottom: '24px' }}>
                  Thank you for reaching out. We will get back to you shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Question about SIP calculations"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-textarea"
                    rows={4}
                    placeholder="Type your message or inquiry here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={loading}
                  style={{ height: '48px', marginTop: '6px' }}
                >
                  {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
