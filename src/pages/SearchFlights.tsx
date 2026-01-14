import React, { useState } from "react";
import { Link } from "react-router-dom";

const SearchFlights: React.FC = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  return (
    <>
      <style>{`
        .search-page {
          padding: 100px 20px 40px 20px;
          min-height: 90vh;
          background: #f4f6f9;
          font-family: Arial, sans-serif;
        }
        .search-box {
          background: #fff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          max-width: 600px;
          margin: auto;
        }
        .search-box h2 {
          text-align: center;
          color: #003580;
          margin-bottom: 25px;
        }
        .search-box input {
          width: 100%;
          padding: 12px;
          margin-bottom: 20px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 14px;
        }
        .search-box button {
          width: 100%;
          padding: 14px;
          border-radius: 6px;
          border: none;
          background: #0071c2;
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }
        .search-box button:hover {
          background: #005a9e;
        }
      `}</style>

      <div className="search-page">
        <div className="search-box">
          <h2>Search Flights</h2>
          <input 
            type="text" 
            placeholder="From" 
            value={from} 
            onChange={(e) => setFrom(e.target.value)} 
          />
          <input 
            type="text" 
            placeholder="To" 
            value={to} 
            onChange={(e) => setTo(e.target.value)} 
          />
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
          />
          <Link to="/flight-results">
          <button>Search Flights</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default SearchFlights;
