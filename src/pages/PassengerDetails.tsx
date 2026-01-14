import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const PassengerDetails: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { flight, passengerCount = 1 } = location.state || {};

  const [passengers, setPassengers] = useState(
    Array.from({ length: passengerCount }, (_, i) => ({
      id: i + 1,
      firstName: '',
      lastName: '',
      gender: 'male',
      dateOfBirth: '',
      passportNumber: '',
      nationality: 'IN',
      contactNumber: '',
      email: ''
    }))
  );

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

  const passengerCardStyles: React.CSSProperties = {
    backgroundColor: '#f8f9ff',
    padding: '25px',
    borderRadius: '10px',
    marginBottom: '25px'
  };

  const passengerHeaderStyles: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  const formStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  };

  const formRowStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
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

  const selectStyles: React.CSSProperties = {
    ...inputStyles,
    backgroundColor: 'white'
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

  const handlePassengerChange = (index: number, field: string, value: string) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value
    };
    setPassengers(updatedPassengers);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/payment', { state: { flight, passengers } });
  };

  if (!flight) {
    return (
      <div style={containerStyles}>
        <div style={contentStyles}>
          <div style={cardStyles}>
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div style={{ fontSize: '24px', color: '#666', marginBottom: '20px' }}>
                No flight information found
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

  return (
    <div style={containerStyles}>
      <div style={contentStyles}>
        <div style={cardStyles}>
          <h1 style={titleStyles}>Passenger Details</h1>

          {/* Flight Summary */}
          <div style={sectionStyles}>
            <h2 style={sectionTitleStyles}>Flight Details</h2>
            <div style={{ backgroundColor: '#f8f9ff', padding: '20px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: '600', color: '#333' }}>
                    {flight.airline} - {flight.flightNumber}
                  </div>
                  <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                    {flight.departure.city} → {flight.arrival.city}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    {flight.departure.date} • {flight.departure.time}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Passenger Forms */}
          <form style={formStyles} onSubmit={handleSubmit}>
            {passengers.map((passenger, index) => (
              <div key={passenger.id} style={passengerCardStyles}>
                <div style={passengerHeaderStyles}>
                  <span style={{ 
                    width: '24px', 
                    height: '24px', 
                    borderRadius: '50%', 
                    backgroundColor: '#0071c2', 
                    color: 'white', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {index + 1}
                  </span>
                  Passenger {index + 1}
                </div>

                <div style={formRowStyles}>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>First Name *</label>
                    <input
                      type="text"
                      style={inputStyles}
                      value={passenger.firstName}
                      onChange={(e) => handlePassengerChange(index, 'firstName', e.target.value)}
                      required
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Last Name *</label>
                    <input
                      type="text"
                      style={inputStyles}
                      value={passenger.lastName}
                      onChange={(e) => handlePassengerChange(index, 'lastName', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div style={formRowStyles}>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Gender</label>
                    <select
                      style={selectStyles}
                      value={passenger.gender}
                      onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Date of Birth *</label>
                    <input
                      type="date"
                      style={inputStyles}
                      value={passenger.dateOfBirth}
                      onChange={(e) => handlePassengerChange(index, 'dateOfBirth', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div style={formRowStyles}>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Passport Number *</label>
                    <input
                      type="text"
                      style={inputStyles}
                      value={passenger.passportNumber}
                      onChange={(e) => handlePassengerChange(index, 'passportNumber', e.target.value)}
                      required
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Nationality</label>
                    <select
                      style={selectStyles}
                      value={passenger.nationality}
                      onChange={(e) => handlePassengerChange(index, 'nationality', e.target.value)}
                    >
                      <option value="IN">India</option>
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>
                </div>

                <div style={formRowStyles}>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Contact Number *</label>
                    <input
                      type="tel"
                      style={inputStyles}
                      value={passenger.contactNumber}
                      onChange={(e) => handlePassengerChange(index, 'contactNumber', e.target.value)}
                      required
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Email Address *</label>
                    <input
                      type="email"
                      style={inputStyles}
                      value={passenger.email}
                      onChange={(e) => handlePassengerChange(index, 'email', e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* Special Requirements */}
            <div style={sectionStyles}>
              <h2 style={sectionTitleStyles}>Special Requirements</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input type="checkbox" />
                  <span>Wheelchair assistance required</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input type="checkbox" />
                  <span>Special meal requirements</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input type="checkbox" />
                  <span>Extra legroom seat</span>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={buttonContainerStyles}>
              <button 
                type="button"
                style={{
                  ...buttonStyles,
                  backgroundColor: 'transparent',
                  border: '2px solid #0071c2',
                  color: '#0071c2'
                }}
                onClick={() => navigate(-1)}
              >
                Back
              </button>
              <button 
                type="submit"
                style={{
                  ...buttonStyles,
                  backgroundColor: '#0071c2',
                  color: 'white'
                }}
              >
                Continue to Payment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PassengerDetails;