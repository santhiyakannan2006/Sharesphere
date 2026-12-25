import axios from "axios";
import React, { useState } from "react";

function SignUp({ onSignUp, onGoToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/send-otp",
        { email }
      );

      alert(response.data.message || "OTP sent successfully!");

      onSignUp({
        name,
        email,
        password
      });

    } catch (error) {
      setError(
        error.response?.data?.detail || "OTP sending failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>🌐 ShareSphere</h1>
        <h2>Create Account</h2>
        <p>Join our sharing community!</p>

        <form onSubmit={handleSignUp}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirm Password</label>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <label>
            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            Show Password
          </label>

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Sending OTP..." : "Create Account"}
          </button>

        </form>

        <p>
          Already have an account?{" "}
          <span
            onClick={onGoToLogin}
            style={{ cursor: "pointer", color: "blue" }}
          >
            Login
          </span>
        </p>

        <p className="login-footer">
          Share More, Care More! 💙
        </p>

      </div>
    </div>
  );
}

export default SignUp;