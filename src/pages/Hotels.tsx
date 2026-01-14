import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Hotels: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 2,
    rooms: 1
  });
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
    background: 'linear-gradient(rgba(0, 53, 128, 0.85), rgba(0, 53, 128, 0.85)), url(https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    borderRadius: '15px',
    padding: '50px 40px',
    color: 'white',
    marginBottom: '40px',
    textAlign: 'center'
  };

  const heroTitleStyles: React.CSSProperties = {
    fontSize: '3rem',
    fontWeight: '800',
    marginBottom: '20px'
  };

  const searchBoxStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    maxWidth: '800px',
    margin: '30px auto 0'
  };

  const formStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  };

  const inputRowStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px'
  };

  const inputGroupStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column'
  };

  const labelStyles: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  };

  const inputStyles: React.CSSProperties = {
    padding: '12px 15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px'
  };

  const searchButtonStyles: React.CSSProperties = {
    padding: '16px 40px',
    backgroundColor: '#0071c2',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '10px',
    alignSelf: 'center'
  };

  const filterContainerStyles: React.CSSProperties = {
    display: 'flex',
    gap: '15px',
    marginBottom: '40px',
    flexWrap: 'wrap'
  };

  const filterButtonStyles: React.CSSProperties = {
    padding: '12px 24px',
    backgroundColor: '#f0f0f0',
    border: 'none',
    borderRadius: '25px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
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

  const hotelsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '30px'
  };

  const hotelCardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  };

  const hotelImageStyles: React.CSSProperties = {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  };

  const hotelContentStyles: React.CSSProperties = {
    padding: '25px'
  };

  const hotelHeaderStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '15px'
  };

  const hotelNameStyles: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333'
  };

  const hotelLocationStyles: React.CSSProperties = {
    fontSize: '14px',
    color: '#666',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  };

  const ratingStyles: React.CSSProperties = {
    backgroundColor: '#003580',
    color: 'white',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  };

  const amenitiesStyles: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '20px'
  };

  const amenityStyles: React.CSSProperties = {
    fontSize: '12px',
    color: '#666',
    backgroundColor: '#f8f9fa',
    padding: '6px 12px',
    borderRadius: '20px'
  };

  const priceContainerStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #eee'
  };

  const priceStyles: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#0071c2'
  };

  const perNightStyles: React.CSSProperties = {
    fontSize: '12px',
    color: '#666'
  };

  const bookButtonStyles: React.CSSProperties = {
    padding: '10px 20px',
    backgroundColor: '#0071c2',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer'
  };

  const popularDestinationsStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
    marginBottom: '40px'
  };

  const destinationsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '25px',
    marginTop: '30px'
  };

  const destinationCardStyles: React.CSSProperties = {
    textAlign: 'center',
    padding: '20px',
    borderRadius: '10px',
    backgroundColor: '#f8f9ff',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  };

  const destinationImageStyles: React.CSSProperties = {
    width: '100%',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '15px'
  };

  const hotels = [
    {
      id: 1,
      name: 'Taj Mahal Palace',
      location: 'Mumbai, India',
      image: 'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      reviews: 1243,
      amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Gym'],
      price: 15000,
      type: 'luxury',
      description: 'Iconic luxury hotel overlooking the Gateway of India'
    },
    {
      id: 2,
      name: 'The Leela Palace',
      location: 'New Delhi, India',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      reviews: 987,
      amenities: ['Free WiFi', 'Pool', 'Spa', '3 Restaurants', 'Bar'],
      price: 12000,
      type: 'luxury',
      description: 'Palatial hotel with royal treatment'
    },
    {
      id: 3,
      name: 'ITC Grand Chola',
      location: 'Chennai, India',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      reviews: 856,
      amenities: ['Free WiFi', 'Pool', 'Business Center', 'Spa', 'Gym'],
      price: 11000,
      type: 'luxury',
      description: 'Grand architecture with modern amenities'
    },
    {
      id: 4,
      name: 'Taj Falaknuma Palace',
      location: 'Hyderabad, India',
      image: 'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      reviews: 654,
      amenities: ['Free WiFi', 'Pool', 'Palace Tour', 'Fine Dining', 'Spa'],
      price: 18000,
      type: 'luxury',
      description: 'Former palace offering royal experience'
    },
    {
      id: 5,
      name: 'Lemon Tree Premier',
      location: 'Bangalore, India',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.2,
      reviews: 432,
      amenities: ['Free WiFi', 'Breakfast', 'Gym', 'Restaurant'],
      price: 4500,
      type: 'business',
      description: 'Modern business hotel with great amenities'
    },
    {
      id: 6,
      name: 'Radisson Blu Plaza',
      location: 'Delhi Airport',
      image: 'https://images.unsplash.com/photo-1559508551-44bff1de756b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.3,
      reviews: 567,
      amenities: ['Airport Shuttle', 'Free WiFi', 'Pool', 'Gym', 'Spa'],
      price: 6500,
      type: 'business',
      description: 'Convenient airport hotel with premium services'
    },
    {
      id: 7,
      name: 'Treebo Trend',
      location: 'Goa, India',
      image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 3.9,
      reviews: 321,
      amenities: ['Free WiFi', 'AC', 'Breakfast', 'Beach Access'],
      price: 2500,
      type: 'budget',
      description: 'Affordable stay near beach'
    },
    {
      id: 8,
      name: 'OYO Flagship',
      location: 'Jaipur, India',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 3.8,
      reviews: 298,
      amenities: ['Free WiFi', 'AC', 'TV', '24/7 Support'],
      price: 1800,
      type: 'budget',
      description: 'Budget-friendly hotel in city center'
    }
  ];

  const popularDestinations = [
    {
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      hotels: 245,
      description: 'Beach paradise'
    },
    {
      name: 'Jaipur',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      hotels: 187,
      description: 'Royal heritage'
    },
    {
      name: 'Kerala',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      hotels: 156,
      description: 'Backwaters & nature'
    },
    {
      name: 'Udaipur',
      image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      hotels: 98,
      description: 'Lake city'
    },
    {
      name: 'Shimla',
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      hotels: 134,
      description: 'Hill station'
    },
    {
      name: 'Agra',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      hotels: 167,
      description: 'Taj Mahal'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Hotels', icon: '🏨' },
    { id: 'luxury', label: 'Luxury', icon: '⭐' },
    { id: 'business', label: 'Business', icon: '💼' },
    { id: 'budget', label: 'Budget', icon: '💰' },
    { id: 'beach', label: 'Beach', icon: '🏖️' },
    { id: 'heritage', label: 'Heritage', icon: '🏛️' },
    { id: 'pool', label: 'Pool', icon: '🏊' },
    { id: 'spa', label: 'Spa', icon: '💆' }
  ];

  const handleSearchHotels = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, navigate to hotel results with search params
    alert(`Searching hotels in ${searchParams.location} for ${searchParams.guests} guests`);
  };

  const handleHotelSelect = (hotelId: number) => {
    navigate(`/hotel/${hotelId}`);
  };

  const handleDestinationSelect = (destination: string) => {
    setSearchParams({...searchParams, location: destination});
  };

  const filteredHotels = hotels.filter(hotel => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'luxury') return hotel.type === 'luxury';
    if (activeFilter === 'business') return hotel.type === 'business';
    if (activeFilter === 'budget') return hotel.type === 'budget';
    if (activeFilter === 'beach') return hotel.location.includes('Goa');
    if (activeFilter === 'heritage') return hotel.location.includes('Jaipur') || hotel.location.includes('Udaipur');
    if (activeFilter === 'pool') return hotel.amenities.includes('Swimming Pool') || hotel.amenities.includes('Pool');
    if (activeFilter === 'spa') return hotel.amenities.includes('Spa');
    return true;
  });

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
        {/* Hero Section with Search */}
        <section style={heroStyles}>
          <h1 style={heroTitleStyles}>Find Your Perfect Stay</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
            Discover amazing hotels, resorts, and stays across India
          </p>
          
          <div style={searchBoxStyles}>
            <form style={formStyles} onSubmit={handleSearchHotels}>
              <div style={inputRowStyles}>
                <div style={inputGroupStyles}>
                  <label style={labelStyles}>📍 Destination</label>
                  <input
                    type="text"
                    style={inputStyles}
                    placeholder="City, area, or hotel name"
                    value={searchParams.location}
                    onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
                  />
                </div>
                <div style={inputGroupStyles}>
                  <label style={labelStyles}>📅 Check-in Date</label>
                    <input
                    type="date"
                    style={inputStyles}
                    value={searchParams.checkIn}
                    onChange={(e) => setSearchParams({...searchParams, checkIn: e.target.value})}
                  />
                </div>
                <div style={inputGroupStyles}>
                  <label style={labelStyles}>📅 Check-out Date</label>
                  <input
                    type="date"
                    style={inputStyles}
                    value={searchParams.checkOut}
                    onChange={(e) => setSearchParams({...searchParams, checkOut: e.target.value})}
                  />
                </div>
              </div>

              <div style={inputRowStyles}>
                <div style={inputGroupStyles}>
                  <label style={labelStyles}>👥 Guests</label>
                  <select
                    style={inputStyles}
                    value={searchParams.guests}
                    onChange={(e) => setSearchParams({...searchParams, guests: parseInt(e.target.value)})}
                  >
                    {[1,2,3,4,5,6].map(num => (
                      <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div style={inputGroupStyles}>
                  <label style={labelStyles}>🚪 Rooms</label>
                  <select
                    style={inputStyles}
                    value={searchParams.rooms}
                    onChange={(e) => setSearchParams({...searchParams, rooms: parseInt(e.target.value)})}
                  >
                    {[1,2,3,4].map(num => (
                      <option key={num} value={num}>{num} Room{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" style={searchButtonStyles}>
                🔍 Search Hotels
              </button>
            </form>
          </div>
        </section>

        {/* Filters */}
        <div style={filterContainerStyles}>
          {filters.map(filter => (
            <button
              key={filter.id}
              style={{
                ...filterButtonStyles,
                backgroundColor: activeFilter === filter.id ? '#0071c2' : '#f0f0f0',
                color: activeFilter === filter.id ? 'white' : '#333'
              }}
              onClick={() => setActiveFilter(filter.id)}
            >
              <span>{filter.icon}</span>
              {filter.label}
            </button>
          ))}
        </div>

        {/* Featured Hotels */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>
            <span>🏨</span>
            Featured Hotels
          </h2>
          <div style={hotelsGridStyles}>
            {filteredHotels.map(hotel => (
              <div 
                key={hotel.id}
                style={hotelCardStyles}
                onClick={() => handleHotelSelect(hotel.id)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.08)';
                }}
              >
                <img 
                  src={hotel.image} 
                  alt={hotel.name}
                  style={hotelImageStyles}
                />
                <div style={hotelContentStyles}>
                  <div style={hotelHeaderStyles}>
                    <div>
                      <h3 style={hotelNameStyles}>{hotel.name}</h3>
                      <div style={hotelLocationStyles}>
                        <span>📍</span>
                        {hotel.location}
                      </div>
                    </div>
                    <div style={ratingStyles}>
                      <span>⭐</span>
                      {hotel.rating} ({hotel.reviews})
                    </div>
                  </div>
                  
                  <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px', lineHeight: '1.5' }}>
                    {hotel.description}
                  </p>
                  
                  <div style={amenitiesStyles}>
                    {hotel.amenities.map((amenity, index) => (
                      <span key={index} style={amenityStyles}>
                        {amenity}
                      </span>
                    ))}
                  </div>
                  
                  <div style={priceContainerStyles}>
                    <div>
                      <div style={priceStyles}>
                        {formatCurrency(hotel.price)}
                      </div>
                      <div style={perNightStyles}>per night</div>
                    </div>
                    <button 
                      style={bookButtonStyles}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleHotelSelect(hotel.id);
                      }}
                    >
                      View Details
                    </button>
                  </div>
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
          <p style={{ fontSize: '16px', color: '#666', marginBottom: '20px' }}>
            Discover trending destinations with amazing hotel options
          </p>
          
          <div style={destinationsGridStyles}>
            {popularDestinations.map(destination => (
              <div 
                key={destination.name}
                style={destinationCardStyles}
                onClick={() => handleDestinationSelect(destination.name)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.backgroundColor = '#eef2ff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.backgroundColor = '#f8f9ff';
                }}
              >
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  style={destinationImageStyles}
                />
                <div style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '5px' }}>
                  {destination.name}
                </div>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                  {destination.description}
                </div>
                <div style={{ fontSize: '12px', color: '#0071c2', backgroundColor: '#e0edff', padding: '4px 10px', borderRadius: '12px', display: 'inline-block' }}>
                  {destination.hotels} hotels
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section style={{ 
          backgroundColor: '#f0f7ff', 
          borderRadius: '15px', 
          padding: '50px 40px',
          marginBottom: '40px'
        }}>
          <h2 style={{ ...sectionTitleStyles, color: '#003580', textAlign: 'center' }}>
            Why Book Hotels With Us?
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '30px',
            marginTop: '40px'
          }}>
            {[
              {
                icon: '💰',
                title: 'Best Price Guarantee',
                description: 'Find a lower price? We\'ll match it and give you additional discount.'
              },
              {
                icon: '✅',
                title: 'Instant Confirmation',
                description: 'Get confirmed booking instantly with e-voucher sent to your email.'
              },
              {
                icon: '🔄',
                title: 'Free Cancellation',
                description: 'Most hotels offer free cancellation up to 24 hours before check-in.'
              },
              {
                icon: '👨‍✈️',
                title: '24/7 Customer Support',
                description: 'Our travel experts are available round-the-clock to assist you.'
              },
              {
                icon: '⭐',
                title: 'Verified Reviews',
                description: 'Read genuine reviews from travelers who stayed at the property.'
              },
              {
                icon: '📱',
                title: 'Mobile-Friendly',
                description: 'Easy booking and management through our mobile app.'
              }
            ].map((feature, index) => (
              <div key={index} style={{ 
                backgroundColor: 'white', 
                padding: '30px', 
                borderRadius: '10px',
                boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '40px', marginBottom: '20px' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#333' }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Hotel Tips */}
        <section style={{ backgroundColor: 'white', borderRadius: '12px', padding: '40px' }}>
          <h2 style={sectionTitleStyles}>
            <span>💡</span>
            Hotel Booking Tips
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '15px' }}>Best Time to Book</h3>
              <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Book 2-3 months in advance for peak season</li>
                <li>Last-minute deals available 1-2 weeks before</li>
                <li>Weekdays often cheaper than weekends</li>
                <li>Check for seasonal discounts</li>
              </ul>
            </div>
            
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '15px' }}>What to Check</h3>
              <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Cancellation and refund policies</li>
                <li>Breakfast inclusion</li>
                <li>Amenities and facilities</li>
                <li>Distance from attractions</li>
              </ul>
            </div>
            
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '15px' }}>Reviews & Ratings</h3>
              <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Read recent reviews (last 3 months)</li>
                <li>Check photos uploaded by guests</li>
                <li>Look for verified reviews</li>
                <li>Consider overall rating and specific aspects</li>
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
            Ready to Book Your Stay?
          </h2>
          <p style={{ fontSize: '1.2rem', opacity: 0.9, marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
            Find the perfect hotel for your next trip with our best deals
          </p>
          <button 
            style={{
              ...searchButtonStyles,
              backgroundColor: '#0071c2',
              fontSize: '20px',
              padding: '18px 50px'
            }}
            onClick={() => document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })}
          >
            🏨 Start Hotel Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hotels;