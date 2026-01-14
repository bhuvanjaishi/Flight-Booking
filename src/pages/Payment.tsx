import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { flight, passengers } = location.state || {};
  
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'netbanking' | 'upi' | 'wallet'>('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const containerStyles: React.CSSProperties = {
    padding: '100px 20px 60px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };

  const contentStyles: React.CSSProperties = {
    maxWidth: '1000px',
    margin: '0 auto',
    display: 'flex',
    gap: '30px'
  };

  const leftPanelStyles: React.CSSProperties = {
    flex: 1
  };

  const rightPanelStyles: React.CSSProperties = {
    width: '350px',
    flexShrink: 0
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    marginBottom: '25px'
  };

  const titleStyles: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: '700',
    color: '#003580',
    marginBottom: '30px'
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px'
  };

  const paymentMethodsStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px',
    marginBottom: '30px'
  };

  const paymentMethodButtonStyles: React.CSSProperties = {
    border: '2px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    backgroundColor: 'white',
    cursor: 'pointer',
    textAlign: 'center',
    transition: 'all 0.3s ease'
  };

  const paymentIconStyles: React.CSSProperties = {
    fontSize: '32px',
    marginBottom: '10px'
  };

  const formStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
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

  const formRowStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px'
  };

  const summaryTitleStyles: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px',
    textAlign: 'center'
  };

  const priceBreakdownStyles: React.CSSProperties = {
    marginTop: '20px'
  };

  const priceRowStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
    fontSize: '14px',
    color: '#666'
  };

  const priceTotalStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #eee',
    fontSize: '20px',
    fontWeight: '600',
    color: '#333'
  };

  const proceedButtonStyles: React.CSSProperties = {
    width: '100%',
    padding: '16px',
    backgroundColor: '#0071c2',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '25px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px'
  };

  const checkboxStyles: React.CSSProperties = {
    marginTop: '20px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px'
  };

  const loadingSpinnerStyles: React.CSSProperties = {
    width: '20px',
    height: '20px',
    border: '2px solid #f3f3f3',
    borderTop: '2px solid #0071c2',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  };

  const calculateTotal = () => {
    const basePrice = flight?.price || 0;
    const passengerCount = passengers?.length || 1;
    return basePrice * passengerCount;
  };

  const handlePayment = async () => {
    if (!agreeTerms) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/booking-success', {
        state: {
          bookingId: `BK${Date.now()}`,
          flight,
          passengers,
          total: calculateTotal()
        }
      });
    }, 2000);
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
    { id: 'upi', name: 'UPI', icon: '📱' },
    { id: 'wallet', name: 'Wallet', icon: '👛' }
  ];

  return (
    <div style={containerStyles}>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      
      <div style={contentStyles}>
        {/* Left Panel - Payment Details */}
        <div style={leftPanelStyles}>
          <div style={cardStyles}>
            <h1 style={titleStyles}>Payment Details</h1>

            {/* Payment Methods */}
            <div>
              <h2 style={sectionTitleStyles}>Select Payment Method</h2>
              <div style={paymentMethodsStyles}>
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    style={{
                      ...paymentMethodButtonStyles,
                      borderColor: paymentMethod === method.id ? '#0071c2' : '#ddd',
                      backgroundColor: paymentMethod === method.id ? '#f0f7ff' : 'white'
                    }}
                    onClick={() => setPaymentMethod(method.id as any)}
                  >
                    <div style={paymentIconStyles}>{method.icon}</div>
                    <div style={{ fontSize: '14px', fontWeight: '600' }}>{method.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card Payment Form */}
            {paymentMethod === 'card' && (
              <form style={formStyles}>
                <div style={inputGroupStyles}>
                  <label style={labelStyles}>Card Number</label>
                  <input
                    type="text"
                    style={inputStyles}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    value={cardDetails.number}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      value = value.replace(/(.{4})/g, '$1 ').trim();
                      setCardDetails({...cardDetails, number: value});
                    }}
                  />
                </div>

                <div style={inputGroupStyles}>
                  <label style={labelStyles}>Cardholder Name</label>
                  <input
                    type="text"
                    style={inputStyles}
                    placeholder="John Doe"
                    value={cardDetails.name}
                    onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                  />
                </div>

                <div style={formRowStyles}>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Expiry Date</label>
                    <input
                      type="text"
                      style={inputStyles}
                      placeholder="MM/YY"
                      maxLength={5}
                      value={cardDetails.expiry}
                      onChange={(e) => {
                        let value = e.target.value.replace(/\D/g, '');
                        if (value.length >= 2) {
                          value = value.substring(0, 2) + '/' + value.substring(2, 4);
                        }
                        setCardDetails({...cardDetails, expiry: value});
                      }}
                    />
                  </div>

                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>CVV</label>
                    <input
                      type="password"
                      style={inputStyles}
                      placeholder="123"
                      maxLength={4}
                      value={cardDetails.cvv}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        setCardDetails({...cardDetails, cvv: value});
                      }}
                    />
                  </div>
                </div>
              </form>
            )}

            {/* UPI Payment Form */}
            {paymentMethod === 'upi' && (
              <form style={formStyles}>
                <div style={inputGroupStyles}>
                  <label style={labelStyles}>UPI ID</label>
                  <input
                    type="text"
                    style={inputStyles}
                    placeholder="username@upi"
                  />
                </div>
                <div style={{ 
                  padding: '15px', 
                  backgroundColor: '#f8f9ff', 
                  borderRadius: '8px',
                  fontSize: '14px',
                  color: '#666'
                }}>
                  Popular UPI Apps: Google Pay, PhonePe, Paytm, BHIM
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right Panel - Order Summary */}
        <div style={rightPanelStyles}>
          <div style={cardStyles}>
            <h2 style={summaryTitleStyles}>Order Summary</h2>

            {/* Flight Info */}
            {flight && (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                  {flight.airline} - {flight.flightNumber}
                </div>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                  {flight.departure.city} → {flight.arrival.city}
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  {flight.departure.date} • {flight.departure.time}
                </div>
              </div>
            )}

            {/* Passengers */}
            {passengers && (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                  Passengers ({passengers.length})
                </div>
                {passengers.map((passenger: any, index: number) => (
                  <div key={index} style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                    {passenger.firstName} {passenger.lastName}
                  </div>
                ))}
              </div>
            )}

            {/* Price Breakdown */}
            <div style={priceBreakdownStyles}>
              <div style={priceRowStyles}>
                <span>Base Fare</span>
                <span>₹{(calculateTotal() * 0.7).toLocaleString()}</span>
              </div>
              <div style={priceRowStyles}>
                <span>Taxes & Fees</span>
                <span>₹{(calculateTotal() * 0.3).toLocaleString()}</span>
              </div>
              <div style={priceRowStyles}>
                <span>Convenience Fee</span>
                <span>₹0</span>
              </div>
              <div style={priceTotalStyles}>
                <span>Total Amount</span>
                <span style={{ color: '#0071c2' }}>₹{calculateTotal().toLocaleString()}</span>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div style={checkboxStyles}>
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              <label htmlFor="terms" style={{ fontSize: '12px', color: '#666', cursor: 'pointer' }}>
                I agree to the Terms & Conditions and authorize the payment
              </label>
            </div>

            {/* Pay Button */}
            <button
              style={{
                ...proceedButtonStyles,
                backgroundColor: agreeTerms ? '#0071c2' : '#ccc',
                cursor: agreeTerms ? 'pointer' : 'not-allowed'
              }}
              onClick={handlePayment}
              disabled={!agreeTerms || isProcessing}
            >
              {isProcessing ? (
                <>
                  <div style={loadingSpinnerStyles}></div>
                  Processing...
                </>
              ) : (
                `Pay ₹${calculateTotal().toLocaleString()}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;