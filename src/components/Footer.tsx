import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const footerStyles: React.CSSProperties = {
    backgroundColor: '#003580',
    color: '#ffffff',
    padding: '60px 0 30px',
    marginTop: 'auto'
  };

  const containerStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  };

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '50px'
  };

  const columnStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column'
  };

  const columnTitleStyles: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '25px',
    color: '#ffffff'
  };

  const footerLinkStyles: React.CSSProperties = {
    color: '#b0b0b0',
    textDecoration: 'none',
    fontSize: '14px',
    marginBottom: '12px',
    transition: 'color 0.3s ease'
  };

  const contactItemStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '15px',
    fontSize: '14px',
    color: '#b0b0b0'
  };

  const bottomSectionStyles: React.CSSProperties = {
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    paddingTop: '30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px'
  };

  const copyrightStyles: React.CSSProperties = {
    fontSize: '14px',
    color: '#b0b0b0'
  };

  const socialIconsStyles: React.CSSProperties = {
    display: 'flex',
    gap: '15px'
  };

  const socialIconStyles: React.CSSProperties = {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    color: '#ffffff',
    textDecoration: 'none'
  };

  return (
    <footer style={footerStyles}>
      <div style={containerStyles}>
        <div style={gridStyles}>
          {/* Company Info */}
          <div style={columnStyles}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={logoStyles}>✈️</div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff' }}>
                SkyJet
              </div>
            </div>
            <p style={{ color: '#b0b0b0', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' }}>
              Your trusted partner for seamless flight bookings worldwide.
            </p>
            <div style={socialIconsStyles}>
              <a href="#" style={socialIconStyles}>f</a>
              <a href="#" style={socialIconStyles}>𝕏</a>
              <a href="#" style={socialIconStyles}>in</a>
              <a href="#" style={socialIconStyles}>ig</a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={columnStyles}>
            <h4 style={columnTitleStyles}>Quick Links</h4>
            <Link to="/search-flights" style={footerLinkStyles}>
              Book Flights
            </Link>
            <a href="#manage" style={footerLinkStyles}>
              Manage Booking
            </a>
            <a href="#status" style={footerLinkStyles}>
              Flight Status
            </a>
            <a href="#checkin" style={footerLinkStyles}>
              Online Check-in
            </a>
            <a href="#deals" style={footerLinkStyles}>
              Special Deals
            </a>
          </div>

          {/* Support */}
          <div style={columnStyles}>
            <h4 style={columnTitleStyles}>Support</h4>
            <a href="#faq" style={footerLinkStyles}>
              FAQ
            </a>
            <a href="#contact" style={footerLinkStyles}>
              Contact Us
            </a>
            <a href="#refund" style={footerLinkStyles}>
              Refund Policy
            </a>
            <a href="#privacy" style={footerLinkStyles}>
              Privacy Policy
            </a>
            <a href="#terms" style={footerLinkStyles}>
              Terms & Conditions
            </a>
          </div>

          {/* Contact */}
          <div style={columnStyles}>
            <h4 style={columnTitleStyles}>Contact Us</h4>
            <div style={contactItemStyles}>
              <span>📞</span>
              <span>+1 (800) 123-4567</span>
            </div>
            <div style={contactItemStyles}>
              <span>✉️</span>
              <span>support@skyjet.com</span>
            </div>
            <div style={contactItemStyles}>
              <span>📍</span>
              <span>123 Airport Road, Travel City</span>
            </div>
          </div>
        </div>

        <div style={bottomSectionStyles}>
          <div style={copyrightStyles}>
            © 2024 SkyJet. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#privacy" style={{ ...footerLinkStyles, margin: 0 }}>
              Privacy Policy
            </a>
            <a href="#cookies" style={{ ...footerLinkStyles, margin: 0 }}>
              Cookie Policy
            </a>
            <a href="#sitemap" style={{ ...footerLinkStyles, margin: 0 }}>
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const logoStyles: React.CSSProperties = {
  width: '40px',
  height: '40px',
  backgroundColor: '#ffffff',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#003580',
  fontSize: '20px',
  fontWeight: 'bold'
};

export default Footer;