import axios from "axios";
import React, { useState } from "react";

function Login({ onLogin, onGoToSignUp, selectedRole, onRoleChange }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotStep, setForgotStep] = useState("email");
  const [loading, setLoading] = useState(false);

  const isAdmin = selectedRole === "admin";

  // Normal Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (isAdmin) {
      if (
        email === "admin@sharesphere.com" &&
        password === "Admin@123"
      ) {
        onLogin();
      } else {
        setError("Invalid Admin Email or Password!");
      }
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "sharesphere-user",
        JSON.stringify(response.data.user)
      );

      onLogin();
    } catch (error) {
      setError(
        error.response?.data?.detail ||
        "Invalid Email or Password!"
      );
    }
  };

  // Step 1: Send OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/forgot-password/send-otp",
        { email }
      );

      setMessage(response.data.message || "OTP sent successfully!");
      setForgotStep("otp");
    } catch (error) {
      setError(
        error.response?.data?.detail ||
        "OTP sending failed!"
      );
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/verify-otp",
        {
          email,
          otp
        }
      );

      setMessage(response.data.message || "OTP verified successfully!");
      setForgotStep("reset");
      setOtp("");
    } catch (error) {
      setError(
        error.response?.data?.detail ||
        "Invalid OTP!"
      );
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters!");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.put(
        "http://127.0.0.1:8000/forgot-password",
        {
          email,
          new_password: newPassword
        }
      );

      setMessage(response.data.message || "Password reset successful!");

      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        setShowForgotPassword(false);
        setForgotStep("email");
        setMessage("");
        setError("");
        setPassword("");
      }, 1500);

    } catch (error) {
      setError(
        error.response?.data?.detail ||
        "Password reset failed!"
      );
    } finally {
      setLoading(false);
    }
  };

  const closeForgotPassword = () => {
    setShowForgotPassword(false);
    setForgotStep("email");
    setError("");
    setMessage("");
    setOtp("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className={`login-page ${isAdmin ? "admin-login" : "user-login"}`}>
      <div className="login-card">

        <div className="login-logo">
          {isAdmin ? "🛡️" : "🌐"}
        </div>

        <h1>ShareSphere</h1>

        {showForgotPassword ? (
          <>
            <h2>
              {forgotStep === "email"
                ? "Forgot Password?"
                : forgotStep === "otp"
                ? "Verify OTP"
                : "Reset Password"}
            </h2>

            <p className="login-subtitle">
              {forgotStep === "email"
                ? "Enter your registered email address"
                : forgotStep === "otp"
                ? "Enter the OTP sent to your email"
                : "Create your new password"}
            </p>

            {forgotStep === "email" && (
              <form onSubmit={handleSendOTP}>
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                {error && <p className="login-error">{error}</p>}
                {message && <p style={{ color: "green" }}>{message}</p>}

                <button
                  type="submit"
                  className="login-submit"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send OTP"}
                </button>
              </form>
            )}

            {forgotStep === "otp" && (
              <form onSubmit={handleVerifyOTP}>
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  readOnly
                />

                <label>Enter OTP</label>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  maxLength={6}
                />

                {error && <p className="login-error">{error}</p>}
                {message && <p style={{ color: "green" }}>{message}</p>}

                <button
                  type="submit"
                  className="login-submit"
                  disabled={loading}
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>
              </form>
            )}

            {forgotStep === "reset" && (
              <form onSubmit={handleResetPassword}>
                <label>New Password</label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                />

                <label>Confirm New Password</label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                />

                {error && <p className="login-error">{error}</p>}
                {message && <p style={{ color: "green" }}>{message}</p>}

                <button
                  type="submit"
                  className="login-submit"
                  disabled={loading}
                >
                  {loading ? "Updating..." : "Reset Password"}
                </button>
              </form>
            )}

            <button
              type="button"
              className="back-role-btn"
              onClick={closeForgotPassword}
            >
              ← Back to Login
            </button>
          </>
        ) : (
          <>
            <h2>{isAdmin ? "Admin Login" : "Welcome Back!"}</h2>

            <p className="login-subtitle">
              {isAdmin
                ? "Manage your community from one place"
                : "Connect, Share and Care with your community"}
            </p>

            <form onSubmit={handleSubmit}>
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <span onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? "Hide" : "Show"}
                </span>
              </div>

              {error && <p className="login-error">{error}</p>}

              <button type="submit" className="login-submit">
                {isAdmin ? "Login as Admin →" : "Login as User →"}
              </button>

              <button
                type="button"
                className="back-role-btn"
                onClick={() => {
                  onRoleChange(isAdmin ? "user" : "admin");
                  setError("");
                  setPassword("");
                }}
              >
                {isAdmin ? "Switch to User Login" : "Switch to Admin Login"}
              </button>
            </form>

            {!isAdmin && (
              <>
                <p
                  style={{
                    textAlign: "right",
                    marginTop: "12px",
                    cursor: "pointer",
                    color: "#2457a6"
                  }}
                  onClick={() => {
                    setShowForgotPassword(true);
                    setError("");
                    setMessage("");
                    setForgotStep("email");
                  }}
                >
                  Forgot Password?
                </p>

                <p className="signup-text">
                  New to ShareSphere?{" "}
                  <span onClick={onGoToSignUp}>Create Account</span>
                </p>
              </>
            )}

            <button
              type="button"
              className="back-role-btn"
              onClick={() => window.location.reload()}
            >
              ← Back to Welcome Page
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Login;