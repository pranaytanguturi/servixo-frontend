import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { mockStorage } from '../services/mockStorage';

const ManageBookingsContent = () => {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    setBookings(mockStorage.getAll('bookings'));
  }, []);

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      (b.userName || b.user || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
      (b.service || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
      (b.proName || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || b.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="search-container">
      <div className="search-header">
        <h2>Global Booking Management</h2>
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search by User, Service, or Professional..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-group">
          {['All', 'Pending', 'Approved', 'Completed', 'Cancelled'].map(status => (
            <div 
              key={status} 
              className={`filter-tag ${filterStatus === status ? 'active' : ''}`}
              onClick={() => setFilterStatus(status)}
            >
              {status}
            </div>
          ))}
        </div>
      </div>

      <div className="glass" style={{ borderRadius: '24px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-dim)', fontSize: '0.9rem', textTransform: 'uppercase' }}>
            <tr>
              <th style={{ padding: '20px' }}>User</th>
              <th style={{ padding: '20px' }}>Service</th>
              <th style={{ padding: '20px' }}>Professional</th>
              <th style={{ padding: '20px' }}>Date/Time</th>
              <th style={{ padding: '20px' }}>Amount</th>
              <th style={{ padding: '20px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length > 0 ? filteredBookings.map((book) => (
              <tr key={book.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <td style={{ padding: '20px' }}>
                  <div style={{ fontWeight: '700' }}>{book.userName || book.user}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>ID: {book.userId}</div>
                </td>
                <td style={{ padding: '20px' }}>{book.service}</td>
                <td style={{ padding: '20px' }}>{book.proName}</td>
                <td style={{ padding: '20px' }}>
                  <div>{book.date}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{book.time}</div>
                </td>
                <td style={{ padding: '20px', fontWeight: '800' }}>{book.amount}</td>
                <td style={{ padding: '20px' }}>
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: '6px', 
                    fontSize: '0.75rem', 
                    fontWeight: '800',
                    background: book.status === 'completed' ? 'var(--success)' : (book.status === 'pending' || book.status === 'upcoming') ? 'var(--primary-glow)' : 'rgba(255, 0, 0, 0.1)',
                    color: book.status === 'completed' ? 'white' : (book.status === 'pending' || book.status === 'upcoming') ? 'var(--primary)' : 'var(--error)'
                  }}>
                    {book.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dim)' }}>No bookings found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ManageBookings = () => (
  <Layout>
    <ManageBookingsContent />
  </Layout>
);

export default ManageBookings;
