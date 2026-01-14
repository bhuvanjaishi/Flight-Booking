import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const location = useLocation();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        {/* Logo */}
        <div className="logo" onClick={() => window.scrollTo(0, 0)}>
          ✈️ FlightBooking
        </div>

        {/* Desktop Links */}
        <div className="nav-links">
          <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
          <Link to="/flights" className={isActive('/flights') ? 'active' : ''}>Flights</Link>
          <Link to="/hotels" className={isActive('/hotels') ? 'active' : ''}>Hotels</Link>
          <Link to="/my-bookings" className={isActive('/my-bookings') ? 'active' : ''}>My Bookings</Link>
          <Link to="/deals">Deals</Link>
          <Link to="/support">Support</Link>
          <Link to="/login" className="sign-in">Sign In</Link>
          <Link to="/signup" className="sign-up">Create Account</Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setShowMobileMenu(!showMobileMenu)}>
          {showMobileMenu ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setShowMobileMenu(false)}>Home</Link>
          <Link to="/flights" onClick={() => setShowMobileMenu(false)}>Flights</Link>
          <Link to="/hotels" onClick={() => setShowMobileMenu(false)}>Hotels</Link>
          <Link to="/my-bookings" onClick={() => setShowMobileMenu(false)}>My Bookings</Link>
          <Link to="/deals" onClick={() => setShowMobileMenu(false)}>Deals</Link>
          <Link to="/support" onClick={() => setShowMobileMenu(false)}>Support</Link>
          <Link to="/login" onClick={() => setShowMobileMenu(false)}>Sign In</Link>
          <Link to="/signup" onClick={() => setShowMobileMenu(false)}>Create Account</Link>
        </div>
      )}

      {/* CSS */}
      <style>{`
        nav.navbar {
          position: fixed;
          top: 0;
          width: 100%;
          background: ${isScrolled ? '#ffffff' : '#003580'};
          color: ${isScrolled ? '#333' : '#fff'};
          box-shadow: ${isScrolled ? '0 2px 10px rgba(0,0,0,0.1)' : 'none'};
          transition: all 0.3s ease;
          z-index: 1000;
        }
        .container {
          max-width: 1300px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
          height: 70px;
        }
        .logo {
          font-size: 22px;
          font-weight: bold;
          cursor: pointer;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .nav-links a {
          text-decoration: none;
          color: inherit;
          font-weight: 500;
          transition: color 0.2s;
        }
        .nav-links a.active {
          color: #0071c2;
          font-weight: 600;
        }
        .nav-links a:hover {
          color: #0071c2;
        }
        .nav-links .sign-in {
          border: 1px solid ${isScrolled ? '#0071c2' : '#fff'};
          padding: 6px 12px;
          border-radius: 4px;
        }
        .nav-links .sign-up {
          background: #0071c2;
          padding: 6px 12px;
          border-radius: 4px;
          color: #fff;
        }
        .nav-links .exclusive {
          font-weight: bold;
          margin-left: 10px;
        }

        /* Mobile */
        .mobile-menu-btn {
          display: none;
          font-size: 24px;
          background: none;
          border: none;
          color: inherit;
          cursor: pointer;
        }
        .mobile-menu {
          display: flex;
          flex-direction: column;
          background: #fff;
          color: #333;
          position: fixed;
          top: 70px;
          left: 0;
          right: 0;
          padding: 20px;
          gap: 15px;
          z-index: 999;
        }
        .mobile-menu a {
          text-decoration: none;
          color: #333;
        }
        .mobile-menu .exclusive {
          font-weight: bold;
        }

        @media (max-width: 1024px) {
          .nav-links {
            display: none;
            padding-right:30px;
            color: red;
          }
          .mobile-menu-btn {
            display: block;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
