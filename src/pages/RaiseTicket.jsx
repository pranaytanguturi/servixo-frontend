import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { mockStorage } from '../services/mockStorage';
import Toast from '../components/Toast';

const RaiseTicket = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [category, setCategory] = useState('Payment');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newTicket = {
      id: `TIC-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: user?.id,
      user: user?.name,
      issue: subject,
      description: description,
      category: category,
      status: 'open',
      priority: 'high',
      messages: [
        { sender: user?.name, role: 'user', content: description, date: new Date().toISOString() }
      ]
    };

    mockStorage.addItem('tickets', newTicket);
    setShowToast(true);
    
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <Layout>
      <div className="main-content-flow">
        <div className="profile-section-header" style={{ marginBottom: '30px' }}>
          <h2>Raise a Support Ticket</h2>
          <p>Tell us about the issue you're facing. Our support team will get back to you shortly.</p>
        </div>

        <div className="glass" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="form-group">
              <label>Issue Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                required
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'var(--border)', background: 'white' }}
              >
                <option value="Payment">Payment & Billing</option>
                <option value="Service Quality">Service Quality</option>
                <option value="Account">Account Issues</option>
                <option value="Professional">Professional Behavior</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input 
                type="text" 
                placeholder="Briefly describe the issue..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: 'var(--border)', background: 'white' }}
              />
            </div>

            <div className="form-group">
              <label>Detailed Description</label>
              <textarea 
                placeholder="Please provide more details about the problem you are experiencing..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                style={{ 
                  width: '100%', 
                  padding: '12px', 
                  borderRadius: '10px', 
                  border: 'var(--border)', 
                  background: 'white', 
                  minHeight: '200px',
                  color: 'var(--text-main)'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Submit Ticket</button>
              <button type="button" className="btn" style={{ flex: 1, background: '#f1f5f9', color: 'var(--text-dim)' }} onClick={() => navigate('/dashboard')}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
      {showToast && <Toast message="Ticket raised successfully! Redirecting..." type="success" onClose={() => setShowToast(false)} />}
    </Layout>
  );
};

export default RaiseTicket;
