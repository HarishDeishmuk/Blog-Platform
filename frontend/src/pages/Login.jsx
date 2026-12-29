
import { Link } from "react-router-dom";
import { PenLine } from "lucide-react";
import "../Auth.css";

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="logo">
          Ink<span>Space.</span>
        </h2>

        <div className="auth-icon">
          <PenLine size={28} />
        </div>

        <h1>Welcome Back!</h1>
        <p>Login to continue your blogging journey.</p>

        <form>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="write-btn auth-submit">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;
