
import { Link } from "react-router-dom";
import { PenLine } from "lucide-react";
import "../Auth.css";

function Register() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="logo">
          Ink<span>Space.</span>
        </h2>

        <div className="auth-icon">
          <PenLine size={28} />
        </div>

        <h1>Create Account</h1>
        <p>Join our community and share your stories.</p>

        <form>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            required
          />

          <button type="submit" className="write-btn auth-submit">
            Create Account
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Register;
