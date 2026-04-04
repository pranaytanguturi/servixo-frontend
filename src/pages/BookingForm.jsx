import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/Services.css';
import '../styles/Profile.css';
import { mockStorage } from '../services/mockStorage';
import { useAuth } from '../context/AuthContext';

const BookingFormContent = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    period: 'AM',
    address: '',
    description: '',
    paymentMethod: 'card',
    upiId: ''
  });

  const service = location.state?.service;

  if (!service) {
    return (
      <div className="profile-page-container" style={{ textAlign: 'center', padding: '100px' }}>
        <h2>No service selected.</h2>
        <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/services')}>Browse Services</button>
      </div>
    );
  }

  const handleChange = (e) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bookingData.date || !bookingData.time || !bookingData.address) {
      alert('Please fill in all required fields.');
      return;
    }

    const priceNum = parseFloat(service.price.replace('$', ''));
    const totalPrice = priceNum + 5;
    
    const newBooking = {
      userId: user?.id || 'guest',
      userName: user?.name || 'Guest User',
      proId: service.proId,
      proName: service.proName,
      service: service.name,
      date: bookingData.date,
      time: `${bookingData.time} ${bookingData.period}`,
      address: bookingData.address,
      description: bookingData.description,
      amount: `$${totalPrice}.00`,
      status: 'pending' // Changed to pending so Pro can approve
    };
    
    mockStorage.addItem('bookings', newBooking);
    
    setStep(4);
  };


  return (
    <div className="profile-page-container">
      <div className="profile-section-header" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px' }}>
          Step {step} of 3
        </div>
        <h2>{step === 1 ? 'Booking Details' : step === 2 ? 'Secure Payment' : step === 3 ? 'Review & Confirm' : 'Confirmed!'}</h2>
        <p style={{ color: 'var(--text-main)', fontSize: '1.2rem', fontWeight: '700', marginTop: '10px' }}>
          {service.name} <span style={{ color: 'var(--text-dim)', fontWeight: '400' }}>• Provided by {service.proName}</span>
        </p>
      </div>

      <div className="profile-card" style={{ maxWidth: '600px', margin: '0 auto', borderTop: `4px solid var(--primary)` }}>
        {step === 1 && (
          <form className="profile-form">
            <div className="form-row">
              <div className="form-group">
                <label>Service Date</label>
                <input type="date" name="date" required onChange={handleChange} value={bookingData.date} />
              </div>
              <div className="form-group">
                <label>Arrival Time</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input type="time" name="time" required onChange={handleChange} value={bookingData.time} style={{ flex: 2 }} />
                  <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '4px', flex: 1 }}>
                    <button 
                      type="button" 
                      onClick={() => setBookingData({ ...bookingData, period: 'AM' })}
                      style={{ 
                        flex: 1, 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        background: bookingData.period === 'AM' ? 'var(--primary)' : 'transparent',
                        color: bookingData.period === 'AM' ? 'white' : 'var(--text-dim)',
                        transition: 'all 0.3s ease'
                      }}
                    >AM</button>
                    <button 
                      type="button" 
                      onClick={() => setBookingData({ ...bookingData, period: 'PM' })}
                      style={{ 
                        flex: 1, 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        background: bookingData.period === 'PM' ? 'var(--primary)' : 'transparent',
                        color: bookingData.period === 'PM' ? 'white' : 'var(--text-dim)',
                        transition: 'all 0.3s ease'
                      }}
                    >PM</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group">
              <label>Service Address</label>
              <input type="text" name="address" placeholder="e.g. 123 Modern Ave, Suite 400" required onChange={handleChange} value={bookingData.address} />
            </div>
            <div className="form-group">
              <label>Special Instructions</label>
              <textarea 
                name="description" 
                placeholder="Any specific tools needed or entry instructions?"
                onChange={handleChange}
                value={bookingData.description}
                style={{ minHeight: '120px' }}
              />
            </div>
            <button type="button" className="btn btn-primary" style={{ marginTop: '10px' }} onClick={nextStep}>Continue to Payment</button>
          </form>
        )}

        {step === 2 && (
          <form className="profile-form">
            <div className="form-group">
              <label>Payment Method</label>
              <select name="paymentMethod" onChange={handleChange} value={bookingData.paymentMethod}>
                <option value="card">Credit/Debit Card</option>
                <option value="upi">UPI / Instant Pay</option>
                <option value="netbanking">Net Banking</option>
                <option value="cod">Cash on Delivery (COD)</option>
              </select>
            </div>
            {bookingData.paymentMethod === 'card' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input type="text" placeholder="Enter Your Name" />
                </div>
                <div className="form-group">
                  <label>Card Number</label>
                  <input type="text" placeholder="XXXX XXXX XXXX XXXX" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry</label>
                    <input type="text" placeholder="MM/YY" />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input type="text" placeholder="***" />
                  </div>
                </div>
              </div>
            )}

            {bookingData.paymentMethod === 'upi' && (
              <div className="form-group" style={{ marginTop: '20px', animation: 'fadeIn 0.3s ease' }}>
                <label>Enter UPI ID (VPA)</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    name="upiId" 
                    placeholder="e.g. yourname@upi" 
                    required 
                    onChange={handleChange} 
                    value={bookingData.upiId} 
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                  <div style={{ 
                    position: 'absolute', 
                    right: '15px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    color: '#00e676', 
                    fontWeight: '800', 
                    fontSize: '0.75rem',
                    background: 'rgba(0,230,118,0.1)',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    pointerEvents: 'none'
                  }}>VERIFIED</div>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '12px', lineHeight: '1.4' }}>
                  Supported apps: PhonePe, GPay, Paytm, Amazon Pay, etc.
                </p>
              </div>
            )}

            {bookingData.paymentMethod === 'cod' && (
              <div style={{ 
                marginTop: '20px', 
                padding: '24px', 
                background: 'rgba(255,193,7,0.05)', 
                borderRadius: '16px', 
                border: '1px solid rgba(255,193,7,0.15)',
                animation: 'fadeIn 0.3s ease'
              }}>
                <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                  <div style={{ fontSize: '2rem' }}>💵</div>
                  <div>
                    <h4 style={{ margin: '0 0 8px', color: '#ffc107', fontWeight: '800' }}>Cash on Delivery (COD)</h4>
                    <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-dim)', lineHeight: '1.6' }}>
                      Please keep <strong>${parseFloat(service.price.replace('$', '')) + 5}.00</strong> ready in cash. Payment will be collected by the professional upon service completion.
                    </p>
                  </div>
                </div>
              </div>
            )}
            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.05)', flex: 1 }} onClick={prevStep}>Back</button>
              <button type="button" className="btn btn-primary" style={{ flex: 2 }} onClick={nextStep}>Confirm Details</button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="profile-form">
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', color: 'var(--text-dim)' }}>
                <span>{service.name}</span>
                <span style={{ color: 'var(--text-main)', fontWeight: '700' }}>{service.price}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', color: 'var(--text-dim)' }}>
                <span>Processing & Platform Fee</span>
                <span style={{ color: 'var(--text-main)', fontWeight: '700' }}>$5.00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 0', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '10px' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: '700' }}>Total Amount</span>
                <span style={{ fontSize: '1.4rem', fontWeight: '900', color: 'var(--success)' }}>${parseFloat(service.price.replace('$', '')) + 5}.00</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.05)', flex: 1 }} onClick={prevStep}>Edit Details</button>
              <button type="button" className="btn btn-primary" style={{ flex: 2 }} onClick={handleSubmit}>
                {bookingData.paymentMethod === 'cod' ? 'Confirm Booking' : 'Pay & Confirm Booking'}
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div style={{ fontSize: '5rem', marginBottom: '30px', animation: 'fadeIn 0.5s ease-out' }}>✨</div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>Booking Confirmed!</h3>
            <p style={{ color: 'var(--text-dim)', marginBottom: '30px', lineHeight: '1.6' }}>
              A notification has been sent to <strong>{service.proName}</strong>. They will arrive on <strong>{bookingData.date}</strong> at <strong>{bookingData.time} {bookingData.period}</strong>.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <button className="btn btn-primary" onClick={() => navigate('/bookings')}>Go to My Bookings</button>
              <button className="btn" style={{ background: 'rgba(255,255,255,0.05)' }} onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const BookingForm = () => (
  <Layout>
    <BookingFormContent />
  </Layout>
);

export default BookingForm;
