import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const BookingSuccess: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingId, flight, passengers, total } = location.state || {};

  const containerStyles: React.CSSProperties = {
    padding: '100px 20px 60px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '50px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    maxWidth: '600px',
    width: '100%',
    textAlign: 'center'
  };

  const successIconStyles: React.CSSProperties = {
    fontSize: '80px',
    color: '#28a745',
    marginBottom: '30px'
  };

  const titleStyles: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#333',
    marginBottom: '20px'
  };

  const subtitleStyles: React.CSSProperties = {
    fontSize: '18px',
    color: '#666',
    marginBottom: '30px',
    lineHeight: '1.6'
  };

  const bookingInfoStyles: React.CSSProperties = {
    backgroundColor: '#f8f9ff',
    borderRadius: '10px',
    padding: '25px',
    marginBottom: '30px'
  };

  const infoRowStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
    fontSize: '16px',
    color: '#333'
  };

  const infoLabelStyles: React.CSSProperties = {
    fontWeight: '600'
  };

  const buttonContainerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginTop: '40px'
  };

  const buttonStyles: React.CSSProperties = {
    padding: '14px 30px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  const emailNoteStyles: React.CSSProperties = {
    fontSize: '14px',
    color: '#666',
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px'
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNewBooking = () => {
    navigate('/search-flights');
  };

  return (
    <div style={containerStyles}>
      <div style={cardStyles}>
        <div style={successIconStyles}>✅</div>
        
        <h1 style={titleStyles}>Booking Confirmed!</h1>
        <p style={subtitleStyles}>
          Your flight has been successfully booked. A confirmation email has been sent to your registered email address.
        </p>

        {/* Booking Information */}
        <div style={bookingInfoStyles}>
          <div style={infoRowStyles}>
            <span style={infoLabelStyles}>Booking Reference:</span>
            <span style={{ color: '#0071c2', fontWeight: '600' }}>
              {bookingId || 'BK' + Date.now().toString().slice(-8)}
            </span>
          </div>
          
          {flight && (
            <>
              <div style={infoRowStyles}>
                <span style={infoLabelStyles}>Flight:</span>
                <span>{flight.airline} - {flight.flightNumber}</span>
              </div>
              <div style={infoRowStyles}>
                <span style={infoLabelStyles}>Route:</span>
                <span>{flight.departure.city} → {flight.arrival.city}</span>
              </div>
              <div style={infoRowStyles}>
                <span style={infoLabelStyles}>Departure:</span>
                <span>{flight.departure.date} at {flight.departure.time}</span>
              </div>
            </>
          )}
          
          {passengers && (
            <div style={infoRowStyles}>
              <span style={infoLabelStyles}>Passengers:</span>
              <span>{passengers.length} traveler{passengers.length > 1 ? 's' : ''}</span>
            </div>
          )}
          
          {total && (
            <div style={infoRowStyles}>
              <span style={infoLabelStyles}>Total Amount:</span>
              <span style={{ color: '#28a745', fontWeight: '600' }}>
                {formatCurrency(total)}
              </span>
            </div>
          )}
        </div>

        {/* Email Note */}
        <div style={emailNoteStyles}>
          <strong>Important:</strong> Please check your email for the e-ticket and booking confirmation. 
          You'll need to present your ID and booking reference at the airport.
        </div>

        {/* Action Buttons */}
        <div style={buttonContainerStyles}>
          <button 
            style={{
              ...buttonStyles,
              backgroundColor: '#0071c2',
              color: 'white'
            }}
            onClick={handlePrint}
          >
            🖨️ Print Booking Details
          </button>
          
          <button 
            style={{
              ...buttonStyles,
              backgroundColor: 'transparent',
              border: '2px solid #0071c2',
              color: '#0071c2'
            }}
            onClick={handleNewBooking}
          >
            ✈️ Book Another Flight
          </button>
          
          <button 
            style={{
              ...buttonStyles,
              backgroundColor: 'transparent',
              border: '2px solid #28a745',
              color: '#28a745'
            }}
            onClick={() => navigate('/my-bookings')}
          >
            📋 View My Bookings
          </button>
        </div>

        {/* Help Text */}
        <div style={{ marginTop: '30px', fontSize: '14px', color: '#666' }}>
          Need help? <a href="#support" style={{ color: '#0071c2', textDecoration: 'none' }}>Contact our support team</a>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;