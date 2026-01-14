import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <>
      <style>{`
        .home-page {
          padding: 80px 20px 40px 20px;
          background: #f4f6f9;
          min-height: 90vh;
          font-family: Arial, sans-serif;
        }
        .hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 60px;
        }
        .hero h1 {
          font-size: 36px;
          color: #003580;
          margin-bottom: 20px;
        }
        .hero p {
          font-size: 18px;
          color: #555;
          margin-bottom: 30px;
        }
        .hero button {
          padding: 14px 28px;
          background: #0071c2;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }
        .hero button:hover {
          background: #005a9e;
        }
        .features {
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 20px;
        }
        .feature-card {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          flex: 1 1 250px;
          text-align: center;
        }
        .feature-card h3 {
          color: #003580;
          margin-bottom: 10px;
        }
        .feature-card p {
          color: #555;
        }
        @media (max-width: 768px) {
          .hero h1 { font-size: 28px; }
          .hero p { font-size: 16px; }
          .features { flex-direction: column; }
        }
      `}</style>

      <div className="home-page">
        <div className="hero">
          <h1>Book Your Flights Instantly</h1>
          <p>Find the best deals on flights and travel the world with ease.</p>
          <Link to="/search-flights">
         <button>Search Flights</button>
           </Link>
        </div>

        <div className="features">
          <div className="feature-card">
            <h3>Fast Booking</h3>
            <p>Book your flight tickets quickly and securely in just a few steps.</p>
          </div>
          <div className="feature-card">
            <h3>Best Prices</h3>
            <p>Compare prices and get the best deals for your travel destinations.</p>
          </div>
          <div className="feature-card">
            <h3>24/7 Support</h3>
            <p>Our support team is available around the clock to assist you.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
