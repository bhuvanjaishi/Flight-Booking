import React, { useState } from 'react';

// TypeScript interfaces
interface FlightDeal {
  id: number;
  title: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  discount: string;
  airline: string;
  departure: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  duration: string;
  stops: number;
  image: string;
  tags: string[];
}

interface FilterOptions {
  priceRange: [number, number];
  airlines: string[];
  stops: number[];
  sortBy: 'price-low' | 'price-high' | 'discount' | 'duration';
}

const FlightDealsPage: React.FC = () => {
  // State for flight deals
  const [deals, setDeals] = useState<FlightDeal[]>([
    {
      id: 1,
      title: "Early Bird Special",
      description: "Book 30 days in advance and save big",
      originalPrice: 1200,
      discountedPrice: 699,
      discount: "42% OFF",
      airline: "AirExpress",
      departure: "JFK",
      destination: "LAX",
      departureDate: "2024-04-15",
      returnDate: "2024-04-22",
      duration: "6h 15m",
      stops: 0,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop",
      tags: ["Non-stop", "Early Bird", "Popular"]
    },
    {
      id: 2,
      title: "Weekend Getaway",
      description: "Perfect short trip with amazing discounts",
      originalPrice: 850,
      discountedPrice: 499,
      discount: "41% OFF",
      airline: "SkyJet",
      departure: "ORD",
      destination: "MIA",
      departureDate: "2024-03-20",
      returnDate: "2024-03-23",
      duration: "3h 30m",
      stops: 1,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w-400&h-250&fit=crop",
      tags: ["Weekend", "Beach", "Limited"]
    },
    {
      id: 3,
      title: "Business Class Upgrade",
      description: "Premium experience at economy prices",
      originalPrice: 2500,
      discountedPrice: 1499,
      discount: "40% OFF",
      airline: "Global Air",
      departure: "LHR",
      destination: "CDG",
      departureDate: "2024-05-10",
      returnDate: "2024-05-17",
      duration: "1h 15m",
      stops: 0,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop",
      tags: ["Business", "Non-stop", "Luxury"]
    },
    {
      id: 4,
      title: "Family Vacation Package",
      description: "Special rates for family bookings",
      originalPrice: 3200,
      discountedPrice: 1999,
      discount: "38% OFF",
      airline: "Family Air",
      departure: "DFW",
      destination: "MCO",
      departureDate: "2024-06-15",
      returnDate: "2024-06-22",
      duration: "2h 45m",
      stops: 0,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop",
      tags: ["Family", "Theme Park", "Summer"]
    },
    {
      id: 5,
      title: "Last Minute Deal",
      description: "Spontaneous trips with huge savings",
      originalPrice: 950,
      discountedPrice: 399,
      discount: "58% OFF",
      airline: "QuickFly",
      departure: "SFO",
      destination: "LAS",
      departureDate: "2024-03-25",
      returnDate: "2024-03-28",
      duration: "1h 30m",
      stops: 0,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop",
      tags: ["Last Minute", "Non-stop", "Hot Deal"]
    },
    {
      id: 6,
      title: "Asia Explorer",
      description: "Long-haul flights at unbeatable prices",
      originalPrice: 1800,
      discountedPrice: 1199,
      discount: "33% OFF",
      airline: "Asia Pacific",
      departure: "LAX",
      destination: "NRT",
      departureDate: "2024-07-01",
      returnDate: "2024-07-15",
      duration: "11h 30m",
      stops: 1,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=250&fit=crop",
      tags: ["International", "Asia", "Adventure"]
    }
  ]);

  // State for filters
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 3000],
    airlines: [],
    stops: [],
    sortBy: 'discount'
  });

  // State for search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Available tags
  const allTags = ["Non-stop", "Early Bird", "Weekend", "Business", "Family", "Last Minute", "International", "Summer", "Luxury", "Popular", "Hot Deal"];

  // Available airlines
  const allAirlines = ["AirExpress", "SkyJet", "Global Air", "Family Air", "QuickFly", "Asia Pacific"];

  // Filter and sort deals
  const filteredDeals = deals
    .filter(deal => {
      // Search filter
      if (searchTerm && !deal.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !deal.destination.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Price filter
      if (deal.discountedPrice < filters.priceRange[0] || deal.discountedPrice > filters.priceRange[1]) {
        return false;
      }

      // Airline filter
      if (filters.airlines.length > 0 && !filters.airlines.includes(deal.airline)) {
        return false;
      }

      // Stops filter
      if (filters.stops.length > 0 && !filters.stops.includes(deal.stops)) {
        return false;
      }

      // Tags filter
      if (selectedTags.length > 0 && !selectedTags.some(tag => deal.tags.includes(tag))) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-low':
          return a.discountedPrice - b.discountedPrice;
        case 'price-high':
          return b.discountedPrice - a.discountedPrice;
        case 'duration':
          return parseInt(a.duration) - parseInt(b.duration);
        case 'discount':
        default:
          return parseInt(b.discount) - parseInt(a.discount);
      }
    });

  // Handle filter changes
  const handlePriceChange = (min: number, max: number) => {
    setFilters({ ...filters, priceRange: [min, max] });
  };

  const handleAirlineToggle = (airline: string) => {
    setFilters({
      ...filters,
      airlines: filters.airlines.includes(airline)
        ? filters.airlines.filter(a => a !== airline)
        : [...filters.airlines, airline]
    });
  };

  const handleStopsToggle = (stop: number) => {
    setFilters({
      ...filters,
      stops: filters.stops.includes(stop)
        ? filters.stops.filter(s => s !== stop)
        : [...filters.stops, stop]
    });
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(
      selectedTags.includes(tag)
        ? selectedTags.filter(t => t !== tag)
        : [...selectedTags, tag]
    );
  };

  const handleSortChange = (sortBy: FilterOptions['sortBy']) => {
    setFilters({ ...filters, sortBy });
  };

  const resetFilters = () => {
    setFilters({
      priceRange: [0, 3000],
      airlines: [],
      stops: [],
      sortBy: 'discount'
    });
    setSearchTerm('');
    setSelectedTags([]);
  };

  // CSS Styles
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#f5f7fa',
      minHeight: '100vh',
      padding: '20px',
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 20px',
      borderRadius: '12px',
      marginBottom: '30px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: '700',
      marginBottom: '10px',
      textAlign: 'center' as const,
    },
    subtitle: {
      fontSize: '1.1rem',
      opacity: '0.9',
      textAlign: 'center' as const,
      maxWidth: '800px',
      margin: '0 auto 20px',
    },
    searchContainer: {
      maxWidth: '600px',
      margin: '0 auto',
    },
    searchInput: {
      width: '100%',
      padding: '15px 20px',
      borderRadius: '50px',
      border: 'none',
      fontSize: '16px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      marginBottom: '20px',
    },
    mainContent: {
      display: 'flex',
      gap: '30px',
      maxWidth: '1400px',
      margin: '0 auto',
    },
    sidebar: {
      flex: '0 0 280px',
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '25px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
      height: 'fit-content',
    },
    dealsGrid: {
      flex: '1',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
      gap: '25px',
    },
    filterSection: {
      marginBottom: '30px',
    },
    filterTitle: {
      fontSize: '1.2rem',
      fontWeight: '600',
      marginBottom: '15px',
      color: '#333',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    resetButton: {
      background: '#667eea',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'background 0.3s',
    },
    priceSlider: {
      width: '100%',
      marginBottom: '20px',
    },
    priceRange: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '10px',
      fontSize: '14px',
      color: '#666',
    },
    filterOption: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '10px',
      cursor: 'pointer',
    },
    checkbox: {
      marginRight: '10px',
      accentColor: '#667eea',
    },
    filterLabel: {
      fontSize: '14px',
      color: '#555',
    },
    tagContainer: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '8px',
      marginTop: '10px',
    },
    tag: {
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
    sortContainer: {
      display: 'flex',
      gap: '10px',
      marginBottom: '25px',
      flexWrap: 'wrap' as const,
    },
    sortButton: {
      padding: '8px 16px',
      borderRadius: '20px',
      border: '1px solid #ddd',
      background: 'white',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.3s',
    },
    dealCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: 'pointer',
    },
    dealImage: {
      width: '100%',
      height: '180px',
      objectFit: 'cover' as const,
    },
    dealContent: {
      padding: '25px',
    },
    dealHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '15px',
    },
    dealTitle: {
      fontSize: '1.3rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '5px',
    },
    dealDescription: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '15px',
    },
    discountBadge: {
      background: '#ff4757',
      color: 'white',
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '600',
    },
    priceContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '15px',
    },
    originalPrice: {
      textDecoration: 'line-through',
      color: '#999',
      fontSize: '16px',
    },
    discountedPrice: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#667eea',
    },
    flightDetails: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '15px',
      padding: '15px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
    },
    route: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#333',
    },
    airline: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '10px',
    },
    dateInfo: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '5px',
    },
    duration: {
      fontSize: '14px',
      color: '#666',
    },
    dealTags: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '8px',
      marginTop: '15px',
    },
    dealTag: {
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '500',
    },
    bookButton: {
      width: '100%',
      padding: '12px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'transform 0.3s',
      marginTop: '15px',
    },
    resultsInfo: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      color: '#666',
    },
    noResults: {
      textAlign: 'center' as const,
      padding: '50px',
      fontSize: '18px',
      color: '#666',
    },
    activeFilter: {
      background: '#667eea',
      color: 'white',
      borderColor: '#667eea',
    },
    activeTag: {
      background: '#667eea',
      color: 'white',
    },
    inactiveTag: {
      background: '#f1f3f5',
      color: '#666',
    },
  };

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <header style={styles.header}>
        <h1 style={styles.title}>✈️ Exclusive Flight Deals</h1>
        <p style={styles.subtitle}>
          Discover amazing discounts on flights worldwide. Book now and save up to 60% on your next journey!
        </p>
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search destinations, airlines, or deals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>
      </header>

      <main style={styles.mainContent}>
        {/* Sidebar Filters */}
        <aside style={styles.sidebar}>
          <div style={{ ...styles.filterSection, ...styles.filterTitle }}>
            <h3>Filters</h3>
            <button 
              onClick={resetFilters}
              style={styles.resetButton}
              onMouseOver={(e) => e.currentTarget.style.background = '#5a6fd8'}
              onMouseOut={(e) => e.currentTarget.style.background = '#667eea'}
            >
              Reset All
            </button>
          </div>

          {/* Price Range Filter */}
          <div style={styles.filterSection}>
            <h4 style={styles.filterTitle}>Price Range</h4>
            <input
              type="range"
              min="0"
              max="3000"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(filters.priceRange[0], parseInt(e.target.value))}
              style={styles.priceSlider}
            />
            <div style={styles.priceRange}>
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
          </div>

          {/* Airlines Filter */}
          <div style={styles.filterSection}>
            <h4 style={styles.filterTitle}>Airlines</h4>
            {allAirlines.map((airline) => (
              <div key={airline} style={styles.filterOption}>
                <input
                  type="checkbox"
                  checked={filters.airlines.includes(airline)}
                  onChange={() => handleAirlineToggle(airline)}
                  style={styles.checkbox}
                  id={`airline-${airline}`}
                />
                <label htmlFor={`airline-${airline}`} style={styles.filterLabel}>
                  {airline}
                </label>
              </div>
            ))}
          </div>

          {/* Stops Filter */}
          <div style={styles.filterSection}>
            <h4 style={styles.filterTitle}>Stops</h4>
            {[0, 1, 2].map((stop) => (
              <div key={stop} style={styles.filterOption}>
                <input
                  type="checkbox"
                  checked={filters.stops.includes(stop)}
                  onChange={() => handleStopsToggle(stop)}
                  style={styles.checkbox}
                  id={`stop-${stop}`}
                />
                <label htmlFor={`stop-${stop}`} style={styles.filterLabel}>
                  {stop === 0 ? 'Non-stop' : `${stop} stop${stop > 1 ? 's' : ''}`}
                </label>
              </div>
            ))}
          </div>

          {/* Tags Filter */}
          <div style={styles.filterSection}>
            <h4 style={styles.filterTitle}>Deal Types</h4>
            <div style={styles.tagContainer}>
              {allTags.map((tag) => (
                <span
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  style={{
                    ...styles.tag,
                    ...(selectedTags.includes(tag) ? styles.activeTag : styles.inactiveTag),
                  }}
                  onMouseOver={(e) => {
                    if (!selectedTags.includes(tag)) {
                      e.currentTarget.style.background = '#e9ecef';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!selectedTags.includes(tag)) {
                      e.currentTarget.style.background = '#f1f3f5';
                    }
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div style={{ flex: 1 }}>
          {/* Sort Options */}
          <div style={styles.sortContainer}>
            <button
              onClick={() => handleSortChange('discount')}
              style={{
                ...styles.sortButton,
                ...(filters.sortBy === 'discount' ? styles.activeFilter : {}),
              }}
            >
              Highest Discount
            </button>
            <button
              onClick={() => handleSortChange('price-low')}
              style={{
                ...styles.sortButton,
                ...(filters.sortBy === 'price-low' ? styles.activeFilter : {}),
              }}
            >
              Price: Low to High
            </button>
            <button
              onClick={() => handleSortChange('price-high')}
              style={{
                ...styles.sortButton,
                ...(filters.sortBy === 'price-high' ? styles.activeFilter : {}),
              }}
            >
              Price: High to Low
            </button>
            <button
              onClick={() => handleSortChange('duration')}
              style={{
                ...styles.sortButton,
                ...(filters.sortBy === 'duration' ? styles.activeFilter : {}),
              }}
            >
              Shortest Duration
            </button>
          </div>

          {/* Results Info */}
          <div style={styles.resultsInfo}>
            <p>Showing {filteredDeals.length} of {deals.length} deals</p>
            <p>Sorted by: {
              filters.sortBy === 'discount' ? 'Highest Discount' :
              filters.sortBy === 'price-low' ? 'Price: Low to High' :
              filters.sortBy === 'price-high' ? 'Price: High to Low' : 'Shortest Duration'
            }</p>
          </div>

          {/* Deals Grid */}
          {filteredDeals.length > 0 ? (
            <div style={styles.dealsGrid}>
              {filteredDeals.map((deal) => (
                <div 
                  key={deal.id} 
                  style={styles.dealCard}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
                  }}
                >
                  <img 
                    src={deal.image} 
                    alt={deal.title} 
                    style={styles.dealImage}
                  />
                  <div style={styles.dealContent}>
                    <div style={styles.dealHeader}>
                      <div>
                        <h3 style={styles.dealTitle}>{deal.title}</h3>
                        <p style={styles.airline}>{deal.airline}</p>
                      </div>
                      <span style={styles.discountBadge}>{deal.discount}</span>
                    </div>
                    
                    <p style={styles.dealDescription}>{deal.description}</p>
                    
                    <div style={styles.priceContainer}>
                      <span style={styles.originalPrice}>${deal.originalPrice}</span>
                      <span style={styles.discountedPrice}>${deal.discountedPrice}</span>
                    </div>
                    
                    <div style={styles.flightDetails}>
                      <div>
                        <div style={styles.route}>{deal.departure} → {deal.destination}</div>
                        <div style={styles.dateInfo}>
                          {new Date(deal.departureDate).toLocaleDateString()} - {new Date(deal.returnDate).toLocaleDateString()}
                        </div>
                        <div style={styles.duration}>Duration: {deal.duration}</div>
                        <div style={styles.duration}>
                          {deal.stops === 0 ? 'Non-stop' : `${deal.stops} stop${deal.stops > 1 ? 's' : ''}`}
                        </div>
                      </div>
                    </div>
                    
                    <div style={styles.dealTags}>
                      {deal.tags.map((tag) => (
                        <span 
                          key={tag} 
                          style={{
                            ...styles.dealTag,
                            backgroundColor: selectedTags.includes(tag) ? '#667eea' : '#e9ecef',
                            color: selectedTags.includes(tag) ? 'white' : '#666',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <button 
                      style={styles.bookButton}
                      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      onClick={() => alert(`Booking ${deal.title} for $${deal.discountedPrice}`)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={styles.noResults}>
              <p>No flight deals match your filters. Try adjusting your criteria!</p>
              <button 
                onClick={resetFilters}
                style={{
                  ...styles.resetButton,
                  marginTop: '20px',
                  padding: '12px 24px',
                  fontSize: '16px',
                }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default FlightDealsPage;