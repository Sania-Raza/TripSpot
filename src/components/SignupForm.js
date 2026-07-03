import "./SignupFormStyles.css";
import bg from "../assets/4.avif";
import { Link } from "react-router-dom";
function SignupForm() {
  return (
    <div className="signup-page">
      <div className="left-side" style={{ backgroundImage: `url(${bg})` }}>
        <Link to="/" className="back-home">
          <i class="fa-solid fa-left-long"></i> Back to Home
        </Link>
        <div className="overlay">
          <h1> TripSpot</h1>
          <p>
            Explore breathtaking destinations and create unforgettable travel
            memories with us.
          </p>
        </div>
      </div>

      <div className="right-side">
        <div className="signup-card">
          <h2>Create Account</h2>

          <p className="subtitle">Join TripSpot today.</p>

          <form>
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" />

            <label>Email</label>
            <input type="email" placeholder="Enter your email" />

            <label>Password</label>
            <input type="password" placeholder="Enter password" />

            <label>Confirm Password</label>
            <input type="password" placeholder="Confirm password" />

            <label>Phone Number</label>
            <input type="text" placeholder="Enter phone number" />

            <button>Create Account</button>
          </form>

          <p className="login-link">
            Already have an account?
            <a href="/login"> Login</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupForm;
