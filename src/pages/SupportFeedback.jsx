import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { mockStorage } from '../services/mockStorage';

const SupportFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const data = mockStorage.getAll('feedback');
    setFeedbacks(data.reverse());
  }, []);

  return (
    <Layout>
      <div className="main-content-flow">
        <div className="profile-section-header" style={{ marginBottom: '30px' }}>
          <h2>Customer Feedback</h2>
          <p>Review and analyze service feedback from all users.</p>
        </div>

        <div className="glass" style={{ padding: '0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(0,0,0,0.02)', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ padding: '20px', fontWeight: '700' }}>Customer</th>
                <th style={{ padding: '20px', fontWeight: '700' }}>Rating</th>
                <th style={{ padding: '20px', fontWeight: '700' }}>Comment</th>
                <th style={{ padding: '20px', fontWeight: '700' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.length > 0 ? feedbacks.map((f, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '20px' }}>
                    <div style={{ fontWeight: '600' }}>{f.userName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>ID: {f.userId}</div>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <div style={{ color: '#FFD700', fontSize: '1.1rem' }}>
                      {'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{f.rating}/5</div>
                  </td>
                  <td style={{ padding: '20px', maxWidth: '400px' }}>
                    <p style={{ margin: '0', fontSize: '0.95rem', color: 'var(--text-main)' }}>{f.comment}</p>
                  </td>
                  <td style={{ padding: '20px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                    {f.date ? new Date(f.date).toLocaleDateString() : 'N/A'}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dim)' }}>
                    No feedback received yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default SupportFeedback;
