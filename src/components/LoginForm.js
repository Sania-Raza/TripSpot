import "./LoginFormStyles.css";
import bg from "../assets/4.avif";
import { Link } from "react-router-dom";

function LoginForm() {
  return (
    <div className="login-page">
      <div className="left-side" style={{ backgroundImage: `url(${bg})` }}>
        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

        <div className="overlay">
          <h1>Welcome Back</h1>
          <p>
            Continue your journey with TripSpot and explore amazing destinations
            around the world.
          </p>
        </div>
      </div>

      <div className="right-side">
        <div className="login-card">
          <h2>Login</h2>

          <p className="subtitle">Sign in to your account</p>

          <form>
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" />

            <label>Password</label>
            <input type="password" placeholder="Enter your password" />

            <div className="forgot">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            <button type="submit">Login</button>
          </form>

          <p className="signup-link">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
