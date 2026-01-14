import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Flights: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  const containerStyles: React.CSSProperties = {
    padding: '100px 20px 60px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };

  const contentStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const heroStyles: React.CSSProperties = {
    background: 'linear-gradient(rgba(0, 53, 128, 0.9), rgba(0, 53, 128, 0.9)), url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    borderRadius: '15px',
    padding: '60px 40px',
    color: 'white',
    marginBottom: '40px',
    textAlign: 'center'
  };

  const heroTitleStyles: React.CSSProperties = {
    fontSize: '3rem',
    fontWeight: '800',
    marginBottom: '20px'
  };

  const heroSubtitleStyles: React.CSSProperties = {
    fontSize: '1.2rem',
    opacity: 0.9,
    maxWidth: '600px',
    margin: '0 auto 30px',
    lineHeight: '1.6'
  };

  const searchButtonStyles: React.CSSProperties = {
    padding: '16px 40px',
    backgroundColor: '#0071c2',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px'
  };

  const filterContainerStyles: React.CSSProperties = {
    display: 'flex',
    gap: '15px',
    marginBottom: '40px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  const filterButtonStyles: React.CSSProperties = {
    padding: '12px 24px',
    backgroundColor: '#f0f0f0',
    border: 'none',
    borderRadius: '25px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  const activeFilterStyles: React.CSSProperties = {
    backgroundColor: '#0071c2',
    color: 'white'
  };

  const sectionStyles: React.CSSProperties = {
    marginBottom: '60px'
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#003580',
    marginBottom: '30px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  };

  const flightsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '30px'
  };

  const flightCardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  };

  const airlineHeaderStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '20px'
  };

  const airlineLogoStyles: React.CSSProperties = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: '#f0f7ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    color: '#0071c2'
  };

  const airlineNameStyles: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333'
  };

  const airlineCodeStyles: React.CSSProperties = {
    fontSize: '14px',
    color: '#666',
    marginTop: '5px'
  };

  const routeInfoStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    paddingBottom: '15px',
    borderBottom: '1px solid #eee'
  };

  const routeCityStyles: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333'
  };

  const routeCodeStyles: React.CSSProperties = {
    fontSize: '12px',
    color: '#666'
  };

  const priceStyles: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#0071c2',
    marginTop: '15px',
    textAlign: 'center'
  };

  const popularDestinationsStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)'
  };

  const destinationsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  };

  const destinationCardStyles: React.CSSProperties = {
    textAlign: 'center',
    padding: '20px',
    borderRadius: '10px',
    backgroundColor: '#f8f9ff',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  };

  const destinationIconStyles: React.CSSProperties = {
    fontSize: '36px',
    marginBottom: '15px',
    color: '#0071c2'
  };

  const featuresSectionStyles: React.CSSProperties = {
    backgroundColor: '#f0f7ff',
    borderRadius: '15px',
    padding: '50px 40px',
    marginTop: '40px'
  };

  const featuresGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    marginTop: '40px'
  };

  const featureCardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)',
    textAlign: 'center'
  };

  const featureIconStyles: React.CSSProperties = {
    fontSize: '40px',
    marginBottom: '20px',
    color: '#0071c2'
  };

  // Mock flights data
  const flights = [
    {
      id: 'ai',
      airline: 'Air India',
      code: 'AI',
      logo: '🛫',
      routes: [
        { from: 'DEL', to: 'BOM', price: 8999 },
        { from: 'DEL', to: 'BLR', price: 10999 },
        { from: 'BOM', to: 'MAA', price: 7999 }
      ],
      description: 'National carrier with extensive domestic network'
    },
    {
      id: 'indigo',
      airline: 'IndiGo',
      code: '6E',
      logo: '🛩️',
      routes: [
        { from: 'DEL', to: 'GOI', price: 7599 },
        { from: 'BOM', to: 'HYD', price: 6899 },
        { from: 'BLR', to: 'CCU', price: 8999 }
      ],
      description: 'Largest airline in India by passengers carried'
    },
    {
      id: 'vistara',
      airline: 'Vistara',
      code: 'UK',
      logo: '✈️',
      routes: [
        { from: 'DEL', to: 'BOM', price: 10999 },
        { from: 'DEL', to: 'BLR', price: 12999 },
        { from: 'BOM', to: 'MAA', price: 9499 }
      ],
      description: 'Full-service carrier with premium experience'
    },
    {
      id: 'spicejet',
      airline: 'SpiceJet',
      code: 'SG',
      logo: '🚀',
      routes: [
        { from: 'DEL', to: 'GOI', price: 6499 },
        { from: 'BOM', to: 'HYD', price: 5899 },
        { from: 'BLR', to: 'CCU', price: 7999 }
      ],
      description: 'Low-cost carrier with value fares'
    },
    {
      id: 'airasia',
      airline: 'AirAsia India',
      code: 'I5',
      logo: '🌏',
      routes: [
        { from: 'DEL', to: 'BLR', price: 6999 },
        { from: 'BOM', to: 'GOI', price: 5499 },
        { from: 'BLR', to: 'MAA', price: 3999 }
      ],
      description: 'International low-cost carrier'
    },
    {
      id: 'gofirst',
      airline: 'Go First',
      code: 'G8',
      logo: '⚡',
      routes: [
        { from: 'DEL', to: 'BOM', price: 6999 },
        { from: 'DEL', to: 'GOI', price: 7499 },
        { from: 'BOM', to: 'BLR', price: 8499 }
      ],
      description: 'Ultra low-cost carrier'
    }
  ];

  const popularDestinations = [
    { city: 'Delhi', code: 'DEL', icon: '🕌', flights: 245 },
    { city: 'Mumbai', code: 'BOM', icon: '🌃', flights: 198 },
    { city: 'Bangalore', code: 'BLR', icon: '💻', flights: 187 },
    { city: 'Chennai', code: 'MAA', icon: '🌊', flights: 156 },
    { city: 'Kolkata', code: 'CCU', icon: '🎭', flights: 134 },
    { city: 'Hyderabad', code: 'HYD', icon: '🍛', flights: 128 },
    { city: 'Goa', code: 'GOI', icon: '🏖️', flights: 98 },
    { city: 'Kochi', code: 'COK', icon: '🚤', flights: 87 }
  ];

  const filters = [
    { id: 'all', label: 'All Airlines' },
    { id: 'full-service', label: 'Full Service' },
    { id: 'low-cost', label: 'Low Cost' },
    { id: 'premium', label: 'Premium' },
    { id: 'domestic', label: 'Domestic' },
    { id: 'international', label: 'International' }
  ];

  const handleSearchFlights = () => {
    navigate('/search-flights');
  };

  const handleFlightSelect = (airlineCode: string) => {
    navigate('/search-flights', { state: { airline: airlineCode } });
  };

  const handleDestinationSelect = (cityCode: string) => {
    navigate('/search-flights', { state: { to: cityCode } });
  };

  const filteredFlights = flights.filter(flight => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'full-service') return ['AI', 'UK'].includes(flight.code);
    if (activeFilter === 'low-cost') return ['6E', 'SG', 'I5', 'G8'].includes(flight.code);
    if (activeFilter === 'premium') return ['UK', 'AI'].includes(flight.code);
    if (activeFilter === 'domestic') return true; // All are domestic in this mock
    return true;
  });

  return (
    <div style={containerStyles}>
      <div style={contentStyles}>
        {/* Hero Section */}
        <section style={heroStyles}>
          <h1 style={heroTitleStyles}>Explore Flights Across India</h1>
          <p style={heroSubtitleStyles}>
            Discover the best flight options from top airlines. Compare prices, check schedules, 
            and book your next journey with confidence.
          </p>
          <button 
            style={searchButtonStyles}
            onClick={handleSearchFlights}
          >
            <span>🔍</span> Search Flights Now
          </button>
        </section>

        {/* Filters */}
        <div style={filterContainerStyles}>
          {filters.map(filter => (
            <button
              key={filter.id}
              style={{
                ...filterButtonStyles,
                ...(activeFilter === filter.id ? activeFilterStyles : {})
              }}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Airlines Section */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>
            <span>✈️</span>
            Top Airlines in India
          </h2>
          <div style={flightsGridStyles}>
            {filteredFlights.map(airline => (
              <div 
                key={airline.id}
                style={flightCardStyles}
                onClick={() => handleFlightSelect(airline.code)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.08)';
                }}
              >
                <div style={airlineHeaderStyles}>
                  <div style={airlineLogoStyles}>{airline.logo}</div>
                  <div>
                    <div style={airlineNameStyles}>{airline.airline}</div>
                    <div style={airlineCodeStyles}>Code: {airline.code}</div>
                  </div>
                </div>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px', lineHeight: '1.5' }}>
                  {airline.description}
                </p>
                {airline.routes.map((route, index) => (
                  <div key={index} style={routeInfoStyles}>
                    <div>
                      <div style={routeCityStyles}>{route.from}</div>
                      <div style={routeCodeStyles}>to</div>
                      <div style={routeCityStyles}>{route.to}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '20px', fontWeight: '600', color: '#0071c2' }}>
                        ₹{route.price.toLocaleString()}
                      </div>
                      <div style={{ fontSize: '12px', color: '#666' }}>Starting from</div>
                    </div>
                  </div>
                ))}
                <div style={priceStyles}>
                  Book with {airline.code}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Destinations */}
        <section style={popularDestinationsStyles}>
          <h2 style={sectionTitleStyles}>
            <span>📍</span>
            Popular Destinations
          </h2>
          <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
            Discover trending destinations with frequent flights and great deals
          </p>
          <div style={destinationsGridStyles}>
            {popularDestinations.map(destination => (
              <div 
                key={destination.code}
                style={destinationCardStyles}
                onClick={() => handleDestinationSelect(destination.code)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.backgroundColor = '#eef2ff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.backgroundColor = '#f8f9ff';
                }}
              >
                <div style={destinationIconStyles}>{destination.icon}</div>
                <div style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '5px' }}>
                  {destination.city}
                </div>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                  {destination.code}
                </div>
                <div style={{ fontSize: '12px', color: '#0071c2', backgroundColor: '#e0edff', padding: '4px 10px', borderRadius: '12px', display: 'inline-block' }}>
                  {destination.flights} daily flights
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section style={featuresSectionStyles}>
          <h2 style={{ ...sectionTitleStyles, color: '#003580' }}>
            Why Book With Us?
          </h2>
          <div style={featuresGridStyles}>
            {[
              {
                icon: '💰',
                title: 'Best Price Guarantee',
                description: 'We guarantee the lowest prices for all flights. Found cheaper? We\'ll match it.'
              },
              {
                icon: '🛡️',
                title: 'Secure Booking',
                description: 'Bank-level security for all transactions. Your data is always protected.'
              },
              {
                icon: '🎫',
                title: 'Easy Modifications',
                description: 'Flexible date changes and easy cancellations with minimal fees.'
              },
              {
                icon: '👨‍✈️',
                title: '24/7 Support',
                description: 'Round-the-clock customer support via phone, email, and chat.'
              },
              {
                icon: '📱',
                title: 'Mobile App',
                description: 'Book, manage, and check-in using our user-friendly mobile app.'
              },
              {
                icon: '⭐',
                title: 'Loyalty Program',
                description: 'Earn points on every booking and redeem for free flights and upgrades.'
              }
            ].map((feature, index) => (
              <div key={index} style={featureCardStyles}>
                <div style={featureIconStyles}>{feature.icon}</div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tips Section */}
        <section style={{ marginTop: '60px', backgroundColor: 'white', borderRadius: '12px', padding: '40px' }}>
          <h2 style={sectionTitleStyles}>
            <span>💡</span>
            Flight Booking Tips
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '15px' }}>Best Time to Book</h3>
              <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Book domestic flights 4-6 weeks in advance</li>
                <li>International flights: 8-12 weeks in advance</li>
                <li>Tuesday and Wednesday often have lower prices</li>
                <li>Avoid booking on weekends and holidays</li>
              </ul>
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '15px' }}>Baggage Tips</h3>
              <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Check airline baggage policies before booking</li>
                <li>Pre-book extra baggage for better rates</li>
                <li>Carry essential items in hand baggage</li>
                <li>Label all baggage with contact details</li>
              </ul>
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '15px' }}>Check-in & Security</h3>
              <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Web check-in opens 48 hours before flight</li>
                <li>Arrive at airport 2 hours before domestic flights</li>
                <li>3 hours before international flights</li>
                <li>Keep ID and documents readily accessible</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div style={{ 
          marginTop: '60px', 
          textAlign: 'center', 
          padding: '50px 40px',
          backgroundColor: '#003580',
          color: 'white',
          borderRadius: '15px'
        }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '20px' }}>
            Ready to Fly?
          </h2>
          <p style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
            Start your journey today with the best flight options and exclusive deals.
          </p>
          <button 
            style={{
              ...searchButtonStyles,
              backgroundColor: '#0071c2',
              fontSize: '20px',
              padding: '18px 50px'
            }}
            onClick={handleSearchFlights}
          >
            ✈️ Start Searching Flights
          </button>
        </div>
      </div>
    </div>
  );
};

export default Flights;


