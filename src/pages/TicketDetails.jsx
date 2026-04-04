import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import '../styles/Services.css';
import { mockStorage } from '../services/mockStorage';

const TicketDetailsContent = () => {
  const location = useLocation();
  const [ticket, setTicket] = useState(location.state?.ticket || mockStorage.getAll('tickets')[0]);
  const [status, setStatus] = useState(ticket?.status || 'open');
  const [priority, setPriority] = useState(ticket?.priority || 'high');
  const [showToast, setShowToast] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [messages, setMessages] = useState(ticket?.messages || []);

  const handleUpdate = () => {
    mockStorage.updateItem('tickets', ticket.id, { status, priority });
    setShowToast(true);
  };

  const handleSendResponse = () => {
    if (!responseText.trim()) return;
    
    const newMessage = {
      sender: 'Support Staff',
      role: 'support',
      content: responseText,
      date: new Date().toISOString()
    };
    
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    mockStorage.updateItem('tickets', ticket.id, { messages: updatedMessages });
    setResponseText('');
  };


  return (
    <div className="search-container">
      <div className="search-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2>Ticket: {ticket?.id || 'TIC-LOAD'}</h2>
            <p style={{ color: 'var(--text-dim)' }}>User: {ticket?.user || 'Unknown'} | Category: {ticket?.category || 'None'}</p>
          </div>
          <button className="btn btn-primary" onClick={handleUpdate}>Update Ticket</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Conversation */}
        <div className="glass" style={{ padding: '30px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3>Message History</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '400px', overflowY: 'auto', paddingRight: '10px' }}>
            {messages.length > 0 ? messages.map((msg, i) => (
              <div 
                key={i} 
                style={{ 
                  padding: '15px', 
                  background: msg.role === 'support' ? 'var(--primary-glow)' : 'rgba(0, 0, 0, 0.03)', 
                  borderRadius: '15px',
                  alignSelf: msg.role === 'support' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  border: msg.role === 'support' ? '1px solid var(--primary)' : '1px solid #e2e8f0'
                }}
              >
                <div style={{ fontWeight: '700', marginBottom: '5px', fontSize: '0.9rem' }}>
                  {msg.sender} <span style={{ fontWeight: 'normal', color: 'var(--text-dim)', fontSize: '0.75rem' }}>• {new Date(msg.date).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p style={{ margin: '0', fontSize: '0.95rem', lineHeight: '1.4' }}>{msg.content}</p>
              </div>
            )) : (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-dim)' }}>
                No messages yet.
              </div>
            )}
          </div>

          <div style={{ marginTop: '20px', borderTop: '1px solid #f1f5f9', paddingTop: '20px' }}>
            <textarea 
              placeholder="Type your response to the user..."
              style={{ 
                background: 'white', 
                border: 'var(--border)', 
                borderRadius: '12px', 
                padding: '15px', 
                color: 'var(--text-main)', 
                minHeight: '120px', 
                width: '100%',
                fontSize: '0.95rem'
              }}
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
            />
            <button className="btn btn-primary" style={{ marginTop: '10px', width: '100%' }} onClick={handleSendResponse}>Send Response</button>
          </div>
        </div>

        {/* Controls */}
        <div className="glass" style={{ padding: '30px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '20px', height: 'fit-content' }}>
          <h3>Settings</h3>
          <div className="input-group">
            <label>Current Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div className="input-group">
            <label>Priority Level</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ color: 'var(--text-dim)' }}>Created</span>
              <span>2026-04-01 15:30</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-dim)' }}>Last Updated</span>
              <span>2026-04-01 16:45</span>
            </div>
          </div>
        </div>
      </div>

      {showToast && <Toast message="Ticket updated successfully!" type="success" onClose={() => setShowToast(false)} />}
    </div>
  );
};

const TicketDetails = () => (
  <Layout>
    <TicketDetailsContent />
  </Layout>
);

export default TicketDetails;
