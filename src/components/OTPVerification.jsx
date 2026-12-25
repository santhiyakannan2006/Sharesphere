import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

function OTPVerification({ email, onVerified, onBack }) {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(`${API_URL}/verify-otp`, {
        email,
        otp
      });

      setMessage(response.data.message || "OTP verified successfully!");
      onVerified();
    } catch (error) {
      setMessage(
        error.response?.data?.detail || "Invalid OTP. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container otp-container">
      <form className="login-card otp-card" onSubmit={handleVerify}>
        <h2>Verify Your Email</h2>
        <p>Enter the OTP sent to {email}</p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        {message && <p>{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <button type="button" onClick={onBack}>
          Back to Sign Up
        </button>
      </form>
    </div>
  );
}

export default OTPVerification;