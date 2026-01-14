import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

const FlightDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const flight = location.state?.flight;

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
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    marginBottom: '30px'
  };

  const titleStyles: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#003580',
    marginBottom: '30px'
  };

  const sectionStyles: React.CSSProperties = {
    marginBottom: '40px'
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '2px solid #f0f0f0'
  };

  const flightInfoStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#f8f9ff',
    borderRadius: '10px',
    marginBottom: '30px'
  };

  const timeInfoStyles: React.CSSProperties = {
    textAlign: 'center'
  };

  const timeStyles: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#333',
    marginBottom: '5px'
  };

  const infoGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  };

  const infoItemStyles: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    padding: '15px',
    borderRadius: '8px'
  };

  const infoLabelStyles: React.CSSProperties = {
    fontSize: '12px',
    color: '#666',
    marginBottom: '5px'
  };

  const infoValueStyles: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333'
  };

  const fareBreakdownStyles: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    marginTop: '20px'
  };

  const fareRowStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
    fontSize: '14px',
    color: '#666'
  };

  const totalRowStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #ddd',
    fontSize: '18px',
    fontWeight: '600',
    color: '#333'
  };

  const buttonContainerStyles: React.CSSProperties = {
    display: 'flex',
    gap: '20px',
    marginTop: '40px'
  };

  const buttonStyles: React.CSSProperties = {
    padding: '16px 40px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    flex: 1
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

  const handleBookNow = () => {
    navigate(`/booking/${flight.id}`, { state: { flight } });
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
        {/* Flight Details Card */}
        <div style={cardStyles}>
          <h1 style={titleStyles}>Flight Details</h1>

          {/* Flight Route */}
          <div style={sectionStyles}>
            <h2 style={sectionTitleStyles}>Flight Route</h2>
            <div style={flightInfoStyles}>
              <div style={timeInfoStyles}>
                <div style={timeStyles}>{flight.departure.time}</div>
                <div style={{ fontSize: '18px', fontWeight: '600', color: '#003580' }}>
                  {flight.departure.code}
                </div>
                <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                  {flight.departure.city}
                </div>
              </div>

              <div style={{ textAlign: 'center', flex: 1, padding: '0 20px' }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                  {flight.duration}
                </div>
                <div style={{
                  height: '2px',
                  backgroundColor: '#0071c2',
                  position: 'relative',
                  margin: '10px 0'
                }}>
                  <div style={{
                    position: 'absolute',
                    left: '50%',
                    top: '-12px',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#0071c2',
                    color: 'white',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px'
                  }}>
                    ✈️
                  </div>
                </div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '20px' }}>
                  {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop`}
                </div>
              </div>

              <div style={timeInfoStyles}>
                <div style={timeStyles}>{flight.arrival.time}</div>
                <div style={{ fontSize: '18px', fontWeight: '600', color: '#003580' }}>
                  {flight.arrival.code}
                </div>
                <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                  {flight.arrival.city}
                </div>
              </div>
            </div>
          </div>

          {/* Flight Information */}
          <div style={sectionStyles}>
            <h2 style={sectionTitleStyles}>Flight Information</h2>
            <div style={infoGridStyles}>
              <div style={infoItemStyles}>
                <div style={infoLabelStyles}>Airline</div>
                <div style={infoValueStyles}>{flight.airline}</div>
              </div>
              <div style={infoItemStyles}>
                <div style={infoLabelStyles}>Flight Number</div>
                <div style={infoValueStyles}>{flight.flightNumber}</div>
              </div>
              <div style={infoItemStyles}>
                <div style={infoLabelStyles}>Aircraft</div>
                <div style={infoValueStyles}>Airbus A320</div>
              </div>
              <div style={infoItemStyles}>
                <div style={infoLabelStyles}>Travel Class</div>
                <div style={infoValueStyles}>Economy</div>
              </div>
            </div>
          </div>

          {/* Baggage Information */}
          <div style={sectionStyles}>
            <h2 style={sectionTitleStyles}>Baggage Information</h2>
            <div style={infoGridStyles}>
              <div style={infoItemStyles}>
                <div style={infoLabelStyles}>Cabin Baggage</div>
                <div style={infoValueStyles}>{flight.baggage.cabin}</div>
              </div>
              <div style={infoItemStyles}>
                <div style={infoLabelStyles}>Checked Baggage</div>
                <div style={infoValueStyles}>{flight.baggage.checked}</div>
              </div>
              <div style={infoItemStyles}>
                <div style={infoLabelStyles}>Extra Baggage</div>
                <div style={infoValueStyles}>Available</div>
              </div>
              <div style={infoItemStyles}>
                <div style={infoLabelStyles}>Sports Equipment</div>
                <div style={infoValueStyles}>Chargeable</div>
              </div>
            </div>
          </div>

          {/* Fare Breakdown */}
          <div style={sectionStyles}>
            <h2 style={sectionTitleStyles}>Fare Breakdown</h2>
            <div style={fareBreakdownStyles}>
              <div style={fareRowStyles}>
                <span>Base Fare</span>
                <span>{formatCurrency(flight.price * 0.7)}</span>
              </div>
              <div style={fareRowStyles}>
                <span>Taxes & Fees</span>
                <span>{formatCurrency(flight.price * 0.3)}</span>
              </div>
              <div style={fareRowStyles}>
                <span>Convenience Fee</span>
                <span>{formatCurrency(0)}</span>
              </div>
              <div style={totalRowStyles}>
                <span>Total Fare</span>
                <span style={{ color: '#0071c2' }}>{formatCurrency(flight.price)}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={buttonContainerStyles}>
            <button 
              style={{
                ...buttonStyles,
                backgroundColor: 'transparent',
                border: '2px solid #0071c2',
                color: '#0071c2'
              }}
              onClick={() => navigate(-1)}
            >
              Back to Results
            </button>
            <button 
              style={{
                ...buttonStyles,
                backgroundColor: '#0071c2',
                color: 'white'
              }}
              onClick={handleBookNow}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;