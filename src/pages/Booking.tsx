import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

const Booking: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const flight = location.state?.flight;
  const [step, setStep] = useState(1);
  const [passengerCount, setPassengerCount] = useState(1);

  const containerStyles: React.CSSProperties = {
    padding: '100px 20px 60px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };

  const contentStyles: React.CSSProperties = {
    maxWidth: '800px',
    margin: '0 auto'
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
  };

  const titleStyles: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#003580',
    marginBottom: '30px',
    textAlign: 'center'
  };

  const stepIndicatorStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '40px',
    position: 'relative'
  };

  const stepItemStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 2
  };

  const stepCircleStyles: React.CSSProperties = {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#0071c2',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    fontSize: '16px',
    marginBottom: '10px'
  };

  const flightSummaryStyles: React.CSSProperties = {
    backgroundColor: '#f8f9ff',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '30px'
  };

  const summaryRowStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  };

  const formStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px'
  };

  const inputGroupStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column'
  };

  const labelStyles: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
    marginBottom: '8px'
  };

  const inputStyles: React.CSSProperties = {
    padding: '12px 15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px'
  };

  const passengerFormStyles: React.CSSProperties = {
    backgroundColor: '#f8f9ff',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px'
  };

  const buttonContainerStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '40px'
  };

  const buttonStyles: React.CSSProperties = {
    padding: '14px 30px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  };

  if (!flight) {
    return (
      <div style={containerStyles}>
        <div style={contentStyles}>
          <div style={cardStyles}>
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div style={{ fontSize: '24px', color: '#666', marginBottom: '20px' }}>
                Flight not found
              </div>
              <button 
                style={{ padding: '12px 30px', backgroundColor: '#0071c2', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                onClick={() => navigate('/search-flights')}
              >
                Search Flights
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate('/passenger-details', { state: { flight, passengerCount } });
    }
  };

  const handlePreviousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate(-1);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div style={containerStyles}>
      <div style={contentStyles}>
        <div style={cardStyles}>
          <h1 style={titleStyles}>Booking Details</h1>

          {/* Step Indicator */}
          <div style={stepIndicatorStyles}>
            <div style={{ position: 'absolute', top: '20px', left: '50px', right: '50px', height: '2px', backgroundColor: '#e0e0e0', zIndex: 1 }}></div>
            <div style={stepItemStyles}>
              <div style={stepCircleStyles}>1</div>
              <div style={{ fontSize: '14px', fontWeight: step === 1 ? '600' : '400', color: step === 1 ? '#0071c2' : '#666' }}>
                Travel Details
              </div>
            </div>
            <div style={stepItemStyles}>
              <div style={{...stepCircleStyles, backgroundColor: step >= 2 ? '#0071c2' : '#e0e0e0'}}>
                {step >= 2 ? '✓' : '2'}
              </div>
              <div style={{ fontSize: '14px', fontWeight: step === 2 ? '600' : '400', color: step === 2 ? '#0071c2' : '#666' }}>
                Passenger Info
              </div>
            </div>
            <div style={stepItemStyles}>
              <div style={{...stepCircleStyles, backgroundColor: step === 3 ? '#0071c2' : '#e0e0e0'}}>
                {step === 3 ? '3' : step > 3 ? '✓' : '3'}
              </div>
              <div style={{ fontSize: '14px', fontWeight: step === 3 ? '600' : '400', color: step === 3 ? '#0071c2' : '#666' }}>
                Review & Pay
              </div>
            </div>
          </div>

          {/* Flight Summary */}
          <div style={flightSummaryStyles}>
            <div style={summaryRowStyles}>
              <div>
                <div style={{ fontSize: '18px', fontWeight: '600', color: '#333' }}>
                  {flight.airline} - {flight.flightNumber}
                </div>
                <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                  {flight.departure.city} to {flight.arrival.city}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#0071c2' }}>
                  {formatCurrency(flight.price * passengerCount)}
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  Total for {passengerCount} passenger{passengerCount > 1 ? 's' : ''}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#666' }}>
              <div>Departure: {flight.departure.date} at {flight.departure.time}</div>
              <div>Duration: {flight.duration}</div>
            </div>
          </div>

          {/* Step 1: Travel Details */}
          {step === 1 && (
            <form style={formStyles}>
              <div style={inputGroupStyles}>
                <label style={labelStyles}>Number of Passengers</label>
                <select
                  style={inputStyles}
                  value={passengerCount}
                  onChange={(e) => setPassengerCount(parseInt(e.target.value))}
                >
                  {[1,2,3,4,5,6].map(num => (
                    <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              <div style={inputGroupStyles}>
                <label style={labelStyles}>Contact Email</label>
                <input
                  type="email"
                  style={inputStyles}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div style={inputGroupStyles}>
                <label style={labelStyles}>Contact Phone Number</label>
                <input
                  type="tel"
                  style={inputStyles}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </form>
          )}

          {/* Step 2: Passenger Info */}
          {step === 2 && (
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>
                Passenger Information
              </h3>
              {[...Array(passengerCount)].map((_, index) => (
                <div key={index} style={passengerFormStyles}>
                  <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px' }}>
                    Passenger {index + 1}
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                    <div style={inputGroupStyles}>
                      <label style={labelStyles}>First Name</label>
                      <input type="text" style={inputStyles} required />
                    </div>
                    <div style={inputGroupStyles}>
                      <label style={labelStyles}>Last Name</label>
                      <input type="text" style={inputStyles} required />
                    </div>
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Date of Birth</label>
                    <input type="date" style={inputStyles} required />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 3: Review & Pay */}
          {step === 3 && (
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>
                Review Your Booking
              </h3>
              
              <div style={{ backgroundColor: '#f8f9ff', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px' }}>Fare Summary</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span>Base Fare x {passengerCount}</span>
                  <span>{formatCurrency(flight.price * 0.7 * passengerCount)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span>Taxes & Fees</span>
                  <span>{formatCurrency(flight.price * 0.3 * passengerCount)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #ddd', fontSize: '18px', fontWeight: '600' }}>
                  <span>Total Amount</span>
                  <span style={{ color: '#0071c2' }}>{formatCurrency(flight.price * passengerCount)}</span>
                </div>
              </div>

              <div style={{ marginTop: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input type="checkbox" required />
                  <span style={{ fontSize: '14px', color: '#666' }}>
                    I agree to the Terms & Conditions and Privacy Policy
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={buttonContainerStyles}>
            <button 
              style={{
                ...buttonStyles,
                backgroundColor: 'transparent',
                border: '2px solid #0071c2',
                color: '#0071c2'
              }}
              onClick={handlePreviousStep}
            >
              Previous
            </button>
            <button 
              style={{
                ...buttonStyles,
                backgroundColor: '#0071c2',
                color: 'white'
              }}
              onClick={handleNextStep}
            >
              {step === 3 ? 'Proceed to Payment' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;