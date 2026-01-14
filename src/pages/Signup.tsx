import { Link } from "react-router-dom";

const Signup: React.FC = () => {
  return (
    <>
      <style>{`
        /* ===== PAGE BACKGROUND ===== */
        .signup-page {
          background: linear-gradient(135deg, #003580, #0066cc);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px 20px;
          font-family: Arial, sans-serif;
        }

        /* ===== CARD ===== */
        .signup-card {
          background: #fff;
          padding: 50px 40px;
          border-radius: 16px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.2);
          max-width: 500px;
          width: 100%;
        }

        .signup-title {
          font-size: 32px;
          font-weight: 700;
          color: #003580;
          text-align: center;
          margin-bottom: 30px;
        }

        /* ===== GRID FORM ===== */
        .signup-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 6px;
          color: #555;
        }

        .form-group input,
        .form-group select {
          padding: 12px 14px;
          font-size: 15px;
          border-radius: 6px;
          border: 1px solid #ccc;
          transition: 0.3s;
        }

        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: #003580;
          box-shadow: 0 0 5px rgba(0,53,128,0.3);
        }

        /* ===== SUBMIT BUTTON ===== */
        .signup-btn {
          margin-top: 30px;
          width: 100%;
          padding: 15px;
          background: #003580;
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: 0.3s;
        }

        .signup-btn:hover {
          background: #0056b3;
        }

        /* ===== FOOTER LINKS ===== */
        .footer-links {
          text-align: center;
          margin-top: 20px;
          font-size: 14px;
        }

        .footer-links a {
          color: #003580;
          font-weight: 500;
          text-decoration: none;
        }

        .footer-links a:hover {
          text-decoration: underline;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 700px) {
          .signup-form {
            grid-template-columns: 1fr;
          }
          .form-group.full-width {
            grid-column: span 1;
          }
        }

      `}</style>

      <div className="signup-page">
        <div className="signup-card">
          <div className="signup-title">Create Your Account</div>

          <form className="signup-form">
            {/* Full Name */}
            <div className="form-group full-width">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" />
            </div>

            {/* Email */}
            <div className="form-group full-width">
              <label>Email</label>
              <input type="email" placeholder="john@example.com" />
            </div>

            {/* Password */}
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter password" />
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm password" />
            </div>

            {/* Gender */}
            <div className="form-group">
              <label>Gender</label>
              <select>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            {/* Contact Number */}
            <div className="form-group">
              <label>Contact Number</label>
              <input type="text" placeholder="+977 9812345678" />
            </div>

            {/* Signup Button */}
            <div className="form-group full-width">
              <button type="submit" className="signup-btn">Sign Up</button>
            </div>
          </form>

          {/* Footer Links */}
          <div className="footer-links">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
