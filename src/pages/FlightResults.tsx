import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  departure: {
    city: string;
    code: string;
    time: string;
    date: string;
    terminal: string;
  };
  arrival: {
    city: string;
    code: string;
    time: string;
    date: string;
    terminal: string;
  };
  duration: string;
  stops: number;
  price: number;
  seats: number;
  baggage: {
    cabin: string;
    checked: string;
  };
}

const FlightResults: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = location.state?.search || {};
  
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    priceRange: [0, 50000],
    airlines: [] as string[],
    stops: [] as number[],
    sortBy: 'price'
  });

  const containerStyles: React.CSSProperties = {
    padding: '100px 20px 60px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };

  const contentStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    gap: '30px'
  };

  const sidebarStyles: React.CSSProperties = {
    width: '280px',
    flexShrink: 0
  };

  const mainStyles: React.CSSProperties = {
    flex: 1
  };

  const headerStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '25px',
    marginBottom: '25px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
  };

  const routeInfoStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '15px'
  };

  const airportStyles: React.CSSProperties = {
    textAlign: 'center'
  };

  const airportCodeStyles: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: '700',
    color: '#003580'
  };

  const airportNameStyles: React.CSSProperties = {
    fontSize: '14px',
    color: '#666'
  };

  const filterCardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '25px',
    marginBottom: '20px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
  };

  const filterTitleStyles: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px'
  };

  const sortBarStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
  };

  const resultCountStyles: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '500',
    color: '#333'
  };

  const flightCardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '25px',
    marginBottom: '20px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  const flightHeaderStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px',
    paddingBottom: '15px',
    borderBottom: '1px solid #eee'
  };

  const airlineInfoStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  };

  const airlineLogoStyles: React.CSSProperties = {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: '#f0f7ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px'
  };

  const flightDetailsStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px'
  };

  const timeInfoStyles: React.CSSProperties = {
    textAlign: 'center'
  };

  const timeStyles: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: '600',
    color: '#333'
  };

  const durationInfoStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flex: 1,
    padding: '0 20px'
  };

  const durationLineStyles: React.CSSProperties = {
    flex: 1,
    height: '2px',
    backgroundColor: '#ddd',
    position: 'relative'
  };

  const flightFooterStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const priceStyles: React.CSSProperties = {
    textAlign: 'right'
  };

  const priceAmountStyles: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: '700',
    color: '#0071c2',
    marginBottom: '5px'
  };

  const selectButtonStyles: React.CSSProperties = {
    padding: '12px 30px',
    backgroundColor: '#0071c2',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer'
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockFlights: Flight[] = [
        {
          id: '1',
          airline: 'Air India',
          airlineLogo: '🛫',
          flightNumber: 'AI 101',
          departure: {
            city: 'Delhi',
            code: 'DEL',
            time: '08:30',
            date: '2024-01-15',
            terminal: 'T3'
          },
          arrival: {
            city: 'Mumbai',
            code: 'BOM',
            time: '10:45',
            date: '2024-01-15',
            terminal: 'T2'
          },
          duration: '2h 15m',
          stops: 0,
          price: 8999,
          seats: 45,
          baggage: {
            cabin: '7 kg',
            checked: '20 kg'
          }
        },
        {
          id: '2',
          airline: 'IndiGo',
          airlineLogo: '🛩️',
          flightNumber: '6E 567',
          departure: {
            city: 'Delhi',
            code: 'DEL',
            time: '14:45',
            date: '2024-01-15',
            terminal: 'T3'
          },
          arrival: {
            city: 'Mumbai',
            code: 'BOM',
            time: '17:00',
            date: '2024-01-15',
            terminal: 'T2'
          },
          duration: '2h 15m',
          stops: 1,
          price: 7599,
          seats: 32,
          baggage: {
            cabin: '7 kg',
            checked: '15 kg'
          }
        },
        {
          id: '3',
          airline: 'Vistara',
          airlineLogo: '✈️',
          flightNumber: 'UK 945',
          departure: {
            city: 'Delhi',
            code: 'DEL',
            time: '10:15',
            date: '2024-01-15',
            terminal: 'T3'
          },
          arrival: {
            city: 'Mumbai',
            code: 'BOM',
            time: '12:30',
            date: '2024-01-15',
            terminal: 'T2'
          },
          duration: '2h 15m',
          stops: 0,
          price: 10999,
          seats: 12,
          baggage: {
            cabin: '7 kg',
            checked: '25 kg'
          }
        }
      ];
      setFlights(mockFlights);
      setLoading(false);
    }, 1500);
  }, []);

  const handleFlightSelect = (flight: Flight) => {
    navigate(`/flight-details/${flight.id}`, { state: { flight } });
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
        {/* Filters Sidebar */}
        <aside style={sidebarStyles}>
          <div style={filterCardStyles}>
            <h3 style={filterTitleStyles}>Filters</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '10px' }}>
                Price Range
              </div>
              <input
                type="range"
                min="0"
                max="50000"
                step="1000"
                style={{ width: '100%' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666', marginTop: '5px' }}>
                <span>₹0</span>
                <span>₹50,000</span>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '10px' }}>
                Stops
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {['Non-stop', '1 Stop', '2+ Stops'].map((stop, index) => (
                  <label key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" />
                    <span>{stop}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '10px' }}>
                Airlines
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {['Air India', 'IndiGo', 'Vistara', 'SpiceJet', 'Go First'].map((airline) => (
                  <label key={airline} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" />
                    <span>{airline}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main style={mainStyles}>
          {/* Search Header */}
          <div style={headerStyles}>
            <div style={routeInfoStyles}>
              <div style={airportStyles}>
                <div style={airportCodeStyles}>DEL</div>
                <div style={airportNameStyles}>Delhi</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '14px', color: '#666' }}>2h 15m • Non-stop</div>
                <div style={{ fontSize: '16px', color: '#333', marginTop: '5px' }}>
                  {searchParams.departure || '15 Jan 2024'}
                </div>
              </div>
              <div style={airportStyles}>
                <div style={airportCodeStyles}>BOM</div>
                <div style={airportNameStyles}>Mumbai</div>
              </div>
            </div>
            <div style={{ fontSize: '14px', color: '#666', textAlign: 'center' }}>
              {searchParams.travelers?.adults || 1} Adult • {searchParams.class || 'Economy'} Class
            </div>
          </div>

          {/* Sort Bar */}
          <div style={sortBarStyles}>
            <div style={resultCountStyles}>
              {flights.length} flights found
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <select style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '6px' }}>
                <option>Sort by: Price (Lowest)</option>
                <option>Sort by: Duration</option>
                <option>Sort by: Departure Time</option>
              </select>
            </div>
          </div>

          {/* Flight Results */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
              <div style={{ fontSize: '16px', color: '#666' }}>Searching for flights...</div>
            </div>
          ) : (
            flights.map((flight) => (
              <div 
                key={flight.id} 
                style={flightCardStyles}
                onClick={() => handleFlightSelect(flight)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.1)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={flightHeaderStyles}>
                  <div style={airlineInfoStyles}>
                    <div style={airlineLogoStyles}>{flight.airlineLogo}</div>
                    <div>
                      <div style={{ fontSize: '18px', fontWeight: '600', color: '#333' }}>
                        {flight.airline}
                      </div>
                      <div style={{ fontSize: '14px', color: '#666' }}>
                        {flight.flightNumber}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '14px', color: '#059669', fontWeight: '500' }}>
                    {flight.seats} seats left
                  </div>
                </div>

                <div style={flightDetailsStyles}>
                  <div style={timeInfoStyles}>
                    <div style={timeStyles}>{flight.departure.time}</div>
                    <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                      {flight.departure.code} • T{flight.departure.terminal}
                    </div>
                  </div>

                  <div style={durationInfoStyles}>
                    <div style={durationLineStyles}>
                      <div style={{
                        position: 'absolute',
                        left: '50%',
                        top: '-10px',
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
                    <div style={{ fontSize: '14px', color: '#666', minWidth: '80px' }}>
                      {flight.duration}
                    </div>
                  </div>

                  <div style={timeInfoStyles}>
                    <div style={timeStyles}>{flight.arrival.time}</div>
                    <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                      {flight.arrival.code} • T{flight.arrival.terminal}
                    </div>
                  </div>
                </div>

                <div style={flightFooterStyles}>
                  <div style={{ display: 'flex', gap: '20px', fontSize: '14px', color: '#666' }}>
                    <div>🎒 {flight.baggage.cabin}</div>
                    <div>🧳 {flight.baggage.checked}</div>
                  </div>
                  <div style={priceStyles}>
                    <div style={priceAmountStyles}>
                      {formatCurrency(flight.price)}
                    </div>
                    <div style={{ fontSize: '14px', color: '#666' }}>
                      per adult
                    </div>
                    <button 
                      style={selectButtonStyles}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFlightSelect(flight);
                      }}
                    >
                      Select
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
};

export default FlightResults;