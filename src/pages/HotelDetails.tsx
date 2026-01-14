import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

const HotelDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const hotel = location.state?.hotel || getHotelById(parseInt(id || '1'));
  
  const [selectedRoom, setSelectedRoom] = useState(0);
  const [selectedDates, setSelectedDates] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
    rooms: 1
  });
  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'amenities' | 'reviews'>('overview');
  const [showGallery, setShowGallery] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Mock hotel data
  const getHotelById = (hotelId: number) => {
    const hotels = [
      {
        id: 1,
        name: 'Taj Mahal Palace',
        location: 'Mumbai, India',
        address: 'Apollo Bunder, Mumbai 400001',
        description: 'An iconic luxury hotel overlooking the Gateway of India and Arabian Sea. Built in 1903, this heritage property combines old-world charm with modern amenities.',
        rating: 4.8,
        reviews: 1243,
        price: 15000,
        images: [
          'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
        ],
        amenities: [
          { name: 'Free WiFi', icon: '📶' },
          { name: 'Swimming Pool', icon: '🏊' },
          { name: 'Spa & Wellness', icon: '💆' },
          { name: 'Fitness Center', icon: '💪' },
          { name: 'Restaurant', icon: '🍽️' },
          { name: 'Bar', icon: '🍹' },
          { name: '24/7 Room Service', icon: '🕐' },
          { name: 'Concierge', icon: '💁' },
          { name: 'Business Center', icon: '💼' },
          { name: 'Parking', icon: '🅿️' }
        ],
        rooms: [
          {
            id: 1,
            type: 'Deluxe Room',
            description: 'Spacious room with sea view, king bed, and marble bathroom',
            size: '45 sq m',
            capacity: '2 Adults',
            amenities: ['Sea View', 'King Bed', 'Marble Bathroom', 'Mini Bar', 'Safe'],
            price: 15000,
            images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
          },
          {
            id: 2,
            type: 'Executive Suite',
            description: 'Luxurious suite with separate living area and butler service',
            size: '85 sq m',
            capacity: '3 Adults',
            amenities: ['Sea View', 'Living Area', 'Butler Service', 'Jacuzzi', 'Mini Bar'],
            price: 25000,
            images: ['https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
          },
          {
            id: 3,
            type: 'Presidential Suite',
            description: 'Opulent suite with panoramic views and exclusive amenities',
            size: '150 sq m',
            capacity: '4 Adults',
            amenities: ['Panoramic View', 'Dining Room', 'Private Pool', 'Butler', 'Lounge'],
            price: 50000,
            images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
          }
        ],
        policies: {
          checkIn: '2:00 PM',
          checkOut: '12:00 PM',
          cancellation: 'Free cancellation up to 48 hours before check-in',
          children: 'Children of all ages are welcome',
          pets: 'Pets are not allowed',
          extraBed: 'Extra bed available on request'
        },
        reviews: [
          {
            id: 1,
            name: 'Rajesh Kumar',
            rating: 5,
            date: '2023-12-15',
            comment: 'Exceptional service and luxurious amenities. The sea view from the room was breathtaking!',
            verified: true
          },
          {
            id: 2,
            name: 'Priya Sharma',
            rating: 4,
            date: '2023-12-10',
            comment: 'Beautiful heritage property with excellent staff. Food was outstanding.',
            verified: true
          },
          {
            id: 3,
            name: 'Amit Patel',
            rating: 5,
            date: '2023-12-05',
            comment: 'Perfect location near Gateway of India. Room was spacious and well-maintained.',
            verified: false
          }
        ]
      },
      // Add more hotels as needed
    ];
    return hotels.find(h => h.id === hotelId) || hotels[0];
  };

  const containerStyles: React.CSSProperties = {
    padding: '100px 20px 60px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };

  const contentStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const backButtonStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#0071c2',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: '20px',
    padding: '10px 0'
  };

  const headerStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    marginBottom: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)'
  };

  const hotelHeaderStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px'
  };

  const hotelNameStyles: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#003580',
    marginBottom: '10px'
  };

  const locationStyles: React.CSSProperties = {
    fontSize: '18px',
    color: '#666',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '15px'
  };

  const ratingStyles: React.CSSProperties = {
    backgroundColor: '#003580',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '16px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const imageGalleryStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr',
    gap: '10px',
    marginBottom: '30px',
    height: '400px'
  };

  const mainImageStyles: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '10px',
    cursor: 'pointer'
  };

  const thumbImageStyles: React.CSSProperties = {
    width: '100%',
    height: '195px',
    objectFit: 'cover',
    borderRadius: '10px',
    cursor: 'pointer'
  };

  const tabContainerStyles: React.CSSProperties = {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '10px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
  };

  const tabButtonStyles: React.CSSProperties = {
    padding: '15px 30px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    flex: 1,
    transition: 'all 0.3s ease'
  };

  const tabContentStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
    marginBottom: '30px'
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '25px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  const bookingCardStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    position: 'sticky',
    top: '120px'
  };

  const priceStyles: React.CSSProperties = {
    fontSize: '36px',
    fontWeight: '700',
    color: '#0071c2',
    marginBottom: '5px'
  };

  const perNightStyles: React.CSSProperties = {
    fontSize: '14px',
    color: '#666',
    marginBottom: '25px'
  };

  const bookButtonStyles: React.CSSProperties = {
    width: '100%',
    padding: '16px',
    backgroundColor: '#0071c2',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '20px'
  };

  const amenitiesGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '20px'
  };

  const amenityCardStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px'
  };

  const roomCardStyles: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    padding: '25px',
    marginBottom: '20px',
    border: '2px solid transparent',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  };

  const reviewCardStyles: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    padding: '25px',
    marginBottom: '20px'
  };

  const modalOverlayStyles: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    zIndex: 1001,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  };

  const modalContentStyles: React.CSSProperties = {
    maxWidth: '90%',
    maxHeight: '90%',
    position: 'relative'
  };

  const modalImageStyles: React.CSSProperties = {
    width: '100%',
    height: 'auto',
    maxHeight: '80vh',
    objectFit: 'contain'
  };

  const closeButtonStyles: React.CSSProperties = {
    position: 'absolute',
    top: '20px',
    right: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    fontSize: '20px',
    cursor: 'pointer'
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleBookNow = () => {
    const bookingData = {
      hotel: hotel,
      room: hotel.rooms[selectedRoom],
      dates: selectedDates,
      total: hotel.rooms[selectedRoom].price * selectedDates.rooms
    };
    navigate('/booking-confirmation', { state: bookingData });
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % hotel.images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + hotel.images.length) % hotel.images.length);
  };

  if (!hotel) {
    return (
      <div style={containerStyles}>
        <div style={contentStyles}>
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>🏨</div>
            <h2 style={{ fontSize: '24px', color: '#666', marginBottom: '20px' }}>
              Hotel not found
            </h2>
            <button 
              style={{
                padding: '12px 30px',
                backgroundColor: '#0071c2',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
              onClick={() => navigate('/hotels')}
            >
              Back to Hotels
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyles}>
      {/* Image Gallery Modal */}
      {showGallery && (
        <div style={modalOverlayStyles} onClick={() => setShowGallery(false)}>
          <div style={modalContentStyles} onClick={(e) => e.stopPropagation()}>
            <button 
              style={closeButtonStyles}
              onClick={() => setShowGallery(false)}
            >
              ✕
            </button>
            <img 
              src={hotel.images[currentImageIndex]} 
              alt={`Hotel ${currentImageIndex + 1}`}
              style={modalImageStyles}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
              <button 
                style={{
                  padding: '10px 20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
                onClick={handlePrevImage}
              >
                ◀ Previous
              </button>
              <div style={{ color: 'white' }}>
                {currentImageIndex + 1} / {hotel.images.length}
              </div>
              <button 
                style={{
                  padding: '10px 20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
                onClick={handleNextImage}
              >
                Next ▶
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={contentStyles}>
        {/* Back Button */}
        <button 
          style={backButtonStyles}
          onClick={() => navigate(-1)}
        >
          ← Back to Hotels
        </button>

        <div style={{ display: 'flex', gap: '30px' }}>
          {/* Left Column - Hotel Details */}
          <div style={{ flex: 1 }}>
            {/* Hotel Header */}
            <div style={headerStyles}>
              <div style={hotelHeaderStyles}>
                <div>
                  <h1 style={hotelNameStyles}>{hotel.name}</h1>
                  <div style={locationStyles}>
                    <span>📍</span>
                    {hotel.location}
                  </div>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    {hotel.address}
                  </div>
                </div>
                <div style={ratingStyles}>
                  <span>⭐</span>
                  {hotel.rating} ({hotel.reviews} reviews)
                </div>
              </div>

              {/* Image Gallery */}
              <div style={imageGalleryStyles}>
                <img 
                  src={hotel.images[0]} 
                  alt="Main hotel"
                  style={mainImageStyles}
                  onClick={() => {
                    setCurrentImageIndex(0);
                    setShowGallery(true);
                  }}
                />
                <img 
                  src={hotel.images[1]} 
                  alt="Hotel view"
                  style={thumbImageStyles}
                  onClick={() => {
                    setCurrentImageIndex(1);
                    setShowGallery(true);
                  }}
                />
                <img 
                  src={hotel.images[2]} 
                  alt="Hotel room"
                  style={thumbImageStyles}
                  onClick={() => {
                    setCurrentImageIndex(2);
                    setShowGallery(true);
                  }}
                />
              </div>

              <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6', marginBottom: '20px' }}>
                {hotel.description}
              </p>

              <button 
                style={{
                  padding: '10px 20px',
                  backgroundColor: 'transparent',
                  border: '1px solid #0071c2',
                  color: '#0071c2',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
                onClick={() => setShowGallery(true)}
              >
                🖼️ View All Photos
              </button>
            </div>

            {/* Tabs Navigation */}
            <div style={tabContainerStyles}>
              <button
                style={{
                  ...tabButtonStyles,
                  backgroundColor: activeTab === 'overview' ? '#0071c2' : 'transparent',
                  color: activeTab === 'overview' ? 'white' : '#666'
                }}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                style={{
                  ...tabButtonStyles,
                  backgroundColor: activeTab === 'rooms' ? '#0071c2' : 'transparent',
                  color: activeTab === 'rooms' ? 'white' : '#666'
                }}
                onClick={() => setActiveTab('rooms')}
              >
                Rooms & Rates
              </button>
              <button
                style={{
                  ...tabButtonStyles,
                  backgroundColor: activeTab === 'amenities' ? '#0071c2' : 'transparent',
                  color: activeTab === 'amenities' ? 'white' : '#666'
                }}
                onClick={() => setActiveTab('amenities')}
              >
                Amenities
              </button>
              <button
                style={{
                  ...tabButtonStyles,
                  backgroundColor: activeTab === 'reviews' ? '#0071c2' : 'transparent',
                  color: activeTab === 'reviews' ? 'white' : '#666'
                }}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews
              </button>
            </div>

            {/* Tab Content */}
            <div style={tabContentStyles}>
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div>
                  <h2 style={sectionTitleStyles}>🏨 Hotel Overview</h2>
                  <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6', marginBottom: '30px' }}>
                    {hotel.description}
                  </p>

                  <div style={{ marginBottom: '40px' }}>
                    <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Hotel Policies</h3>
                    <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                        <div>
                          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Check-in</div>
                          <div style={{ fontWeight: '600' }}>{hotel.policies.checkIn}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Check-out</div>
                          <div style={{ fontWeight: '600' }}>{hotel.policies.checkOut}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Cancellation</div>
                          <div style={{ fontWeight: '600' }}>{hotel.policies.cancellation}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Children</div>
                          <div style={{ fontWeight: '600' }}>{hotel.policies.children}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Pets</div>
                          <div style={{ fontWeight: '600' }}>{hotel.policies.pets}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Extra Bed</div>
                          <div style={{ fontWeight: '600' }}>{hotel.policies.extraBed}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Location</h3>
                    <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                        <span style={{ fontSize: '24px' }}>📍</span>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '18px' }}>{hotel.location}</div>
                          <div style={{ color: '#666' }}>{hotel.address}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                        Located in the heart of the city, just minutes away from major attractions, 
                        shopping districts, and business centers.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Rooms Tab */}
              {activeTab === 'rooms' && (
                <div>
                  <h2 style={sectionTitleStyles}>🛏️ Rooms & Suites</h2>
                  <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
                    Choose from our selection of luxurious rooms and suites
                  </p>

                  {hotel.rooms.map((room, index) => (
                    <div 
                      key={room.id}
                      style={{
                        ...roomCardStyles,
                        borderColor: selectedRoom === index ? '#0071c2' : 'transparent'
                      }}
                      onClick={() => setSelectedRoom(index)}
                    >
                      <div style={{ display: 'flex', gap: '20px' }}>
                        <img 
                          src={room.images[0]} 
                          alt={room.type}
                          style={{ width: '200px', height: '150px', objectFit: 'cover', borderRadius: '8px' }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                            <div>
                              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#333', marginBottom: '5px' }}>
                                {room.type}
                              </h3>
                              <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                                {room.description}
                              </p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontSize: '24px', fontWeight: '700', color: '#0071c2' }}>
                                {formatCurrency(room.price)}
                              </div>
                              <div style={{ fontSize: '12px', color: '#666' }}>per night</div>
                            </div>
                          </div>
                          
                          <div style={{ display: 'flex', gap: '20px', marginBottom: '15px', fontSize: '14px', color: '#666' }}>
                            <div>
                              <span style={{ fontWeight: '600' }}>Size:</span> {room.size}
                            </div>
                            <div>
                              <span style={{ fontWeight: '600' }}>Capacity:</span> {room.capacity}
                            </div>
                          </div>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {room.amenities.map((amenity, idx) => (
                              <span 
                                key={idx}
                                style={{
                                  fontSize: '12px',
                                  color: '#0071c2',
                                  backgroundColor: '#e0edff',
                                  padding: '4px 10px',
                                  borderRadius: '12px'
                                }}
                              >
                                {amenity}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Amenities Tab */}
              {activeTab === 'amenities' && (
                <div>
                  <h2 style={sectionTitleStyles}>⭐ Hotel Amenities</h2>
                  <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
                    Enjoy our wide range of facilities and services
                  </p>

                  <div style={amenitiesGridStyles}>
                    {hotel.amenities.map((amenity, index) => (
                      <div key={index} style={amenityCardStyles}>
                        <div style={{ fontSize: '24px' }}>{amenity.icon}</div>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '16px' }}>{amenity.name}</div>
                          <div style={{ fontSize: '12px', color: '#666' }}>Available</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews Tab */}
              {activeTab === 'reviews' && (
                <div>
                  <h2 style={sectionTitleStyles}>⭐ Guest Reviews</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                    <div style={ratingStyles}>
                      {hotel.rating} / 5
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '18px' }}>Excellent</div>
                      <div style={{ fontSize: '14px', color: '#666' }}>{hotel.reviews} verified reviews</div>
                    </div>
                  </div>

                  {hotel.reviews.map(review => (
                    <div key={review.id} style={reviewCardStyles}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '16px' }}>{review.name}</div>
                          <div style={{ fontSize: '12px', color: '#666' }}>{review.date}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <span style={{ color: '#ffc107' }}>★</span>
                          <span style={{ fontWeight: '600' }}>{review.rating}.0</span>
                          {review.verified && (
                            <span style={{ fontSize: '12px', color: '#28a745', backgroundColor: '#d1fae5', padding: '2px 6px', borderRadius: '10px' }}>
                              Verified
                            </span>
                          )}
                        </div>
                      </div>
                      <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div style={{ width: '350px', flexShrink: 0 }}>
            <div style={bookingCardStyles}>
              <div style={priceStyles}>
                {formatCurrency(hotel.rooms[selectedRoom].price)}
              </div>
              <div style={perNightStyles}>per night (exclusive of taxes)</div>

              {/* Date Selection */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Check-in Date</div>
                <input
                  type="date"
                  style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px', marginBottom: '15px' }}
                  value={selectedDates.checkIn}
                  onChange={(e) => setSelectedDates({...selectedDates, checkIn: e.target.value})}
                />
                
                <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Check-out Date</div>
                <input
                  type="date"
                  style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px', marginBottom: '15px' }}
                  value={selectedDates.checkOut}
                  onChange={(e) => setSelectedDates({...selectedDates, checkOut: e.target.value})}
                />
              </div>

              {/* Room & Guest Selection */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>Rooms</div>
                    <select
                      style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginTop: '5px' }}
                      value={selectedDates.rooms}
                      onChange={(e) => setSelectedDates({...selectedDates, rooms: parseInt(e.target.value)})}
                    >
                      {[1,2,3,4].map(num => (
                        <option key={num} value={num}>{num} Room{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>Guests</div>
                    <select
                      style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginTop: '5px' }}
                      value={selectedDates.guests}
                      onChange={(e) => setSelectedDates({...selectedDates, guests: parseInt(e.target.value)})}
                    >
                      {[1,2,3,4].map(num => (
                        <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Selected Room */}
              <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>Selected Room</div>
                <div style={{ fontWeight: '600' }}>{hotel.rooms[selectedRoom].type}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>Includes: {hotel.rooms[selectedRoom].amenities.slice(0, 3).join(', ')}</div>
              </div>

              {/* Price Breakdown */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span>Room Price x{selectedDates.rooms}</span>
                  <span>{formatCurrency(hotel.rooms[selectedRoom].price * selectedDates.rooms)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span>Taxes & Fees</span>
                  <span>{formatCurrency(hotel.rooms[selectedRoom].price * selectedDates.rooms * 0.18)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #ddd', fontWeight: '600', fontSize: '18px' }}>
                  <span>Total</span>
                  <span>{formatCurrency(hotel.rooms[selectedRoom].price * selectedDates.rooms * 1.18)}</span>
                </div>
              </div>

              <button 
                style={bookButtonStyles}
                onClick={handleBookNow}
              >
                Book Now
              </button>

              <div style={{ fontSize: '12px', color: '#666', textAlign: 'center', marginTop: '15px' }}>
                Free cancellation • No prepayment needed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;