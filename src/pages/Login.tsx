import { Link } from "react-router-dom";

const Login: React.FC = () => {
  return (
    <>
      <style>{`
        /* ===== PAGE BACKGROUND ===== */
        .login-page {
          background: linear-gradient(135deg, #003580, #0066cc);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px 20px;
          font-family: Arial, sans-serif;
        }

        /* ===== CARD ===== */
        .login-card {
          background: #fff;
          padding: 50px 40px;
          border-radius: 16px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.2);
          max-width: 450px;
          width: 100%;
        }

        .login-title {
          font-size: 32px;
          font-weight: 700;
          color: #003580;
          text-align: center;
          margin-bottom: 30px;
        }

        /* ===== FORM GROUP ===== */
        .form-group {
          display: flex;
          flex-direction: column;
          margin-bottom: 20px;
        }

        .form-group label {
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 6px;
          color: #555;
        }

        .form-group input {
          padding: 12px 14px;
          font-size: 15px;
          border-radius: 6px;
          border: 1px solid #ccc;
          transition: 0.3s;
        }

        .form-group input:focus {
          outline: none;
          border-color: #003580;
          box-shadow: 0 0 5px rgba(0,53,128,0.3);
        }

        /* ===== SUBMIT BUTTON ===== */
        .login-btn {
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

        .login-btn:hover {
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
        @media (max-width: 500px) {
          .login-card {
            width: 100%;
            padding: 35px 25px;
          }
        }
      `}</style>

      <div className="login-page">
        <div className="login-card">
          <div className="login-title">Login to Your Account</div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>

          {/* Login Button */}
          <button className="login-btn">Login</button>

          {/* Footer Links */}
          <div className="footer-links">
            <p>
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>
            <p>
              <Link to="#">Forgot Password?</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
