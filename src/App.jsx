import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import axios from "axios";
import OTPVerification from "./components/OTPVerification";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import AdminSidebar from "./components/AdminSidebar";
import MobileMenu from "./components/MobileMenu";
import LogoutModel from "./components/LogoutModel";
import Login from "./components/Login";
import SignUp from "./components/SignUp";

import RoleSelection from "./pages/RoleSelection";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ShareItems from "./pages/ShareItems";
import RequestItems from "./pages/RequestItems";
import Community from "./pages/Community";
import MyActivities from "./pages/MyActivities";
import MyProfile from "./pages/MyProfile";
import ManageUsers from "./pages/ManageUsers";
import ManageShareItems from "./pages/ManageShareItems";
import ManageRequests from "./pages/ManageRequests";
import ManageCommunity from "./pages/ManageCommunity";
import Reports from "./pages/Reports";

import "./App.css";

function App() {
  

  const [showRoleSelection, setShowRoleSelection] = useState(false);

  const [selectedRole, setSelectedRole] = useState(
    () => localStorage.getItem("sharesphere-role") || ""
  );

  // const [showSignup, setShowSignup] = useState(
  //   () => localStorage.getItem("isLoggedIn") !== "true"
  // );

  const [showSignup, setShowSignup] = useState(true)

  const [showOTP, setShowOTP] = useState(false);
  const [pendingSignup, setPendingSignup] = useState(null);

  const [showLogin, setShowLogin] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("isLoggedIn") === "true"
  );

  const [adminPage, setAdminPage] = useState("Admin Dashboard");

  const location = useLocation();
  const navigate = useNavigate();

  const pagePaths = {
    "/": "Dashboard",
    "/share-items": "Share Items",
    "/request-items": "Request Items",
    "/community": "Community",
    "/my-activities": "My Activities",
    "/my-profile": "My Profile"
  };

  const activePage = pagePaths[location.pathname] || "Dashboard";

  const handleNavigate = (page) => {
    const path = Object.keys(pagePaths).find(
      (key) => pagePaths[key] === page
    );

    if (path) navigate(path);
  };

  const [theme, setTheme] = useState(
    localStorage.getItem("sharesphere-theme") || "light"
  );

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("sharesphere-theme", newTheme);
  };

  const handleUserSelection = () => {
    setSelectedRole("user");
    setShowRoleSelection(false);
    setShowLogin(true);
    setShowSignup(false);
  };

  const handleAdminSelection = () => {
    setSelectedRole("admin");
    setShowRoleSelection(false);
    setShowLogin(true);
  };

  const handleOTPVerified = async () => {
  try {
    await axios.post("http://127.0.0.1:8000/register", pendingSignup);

    setPendingSignup(null);
    setShowOTP(false);
    setShowLogin(true);

    alert("Registration successful! Please login.");
  } catch (error) {
    alert(error.response?.data?.detail || "Registration failed");
  }
  };

  const handleLogin = () => {
      const user = JSON.parse(
      localStorage.getItem("sharesphere-user") || "{}"
      );
 
      localStorage.setItem("sharesphere-user-id", user.id);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("sharesphere-role", selectedRole);

    setIsLoggedIn(true);
    setShowLogin(false);
    setShowSignup(false);
    setAdminPage("Admin Dashboard");

    navigate("/");
  };

  const handleLogout = () => {
    setShowLogout(true);
  };

  const confirmLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    localStorage.removeItem("sharesphere-role");

    setIsLoggedIn(false);
    setSelectedRole("");
    setShowLogout(false);
    setShowRoleSelection(false);
    setShowLogin(true);

    navigate("/");
  };

  // OTP Verification Page
  if (showOTP) {
  return (
    <OTPVerification
      email={pendingSignup?.email}
      onVerified={handleOTPVerified}
      onBack={() => {
        setShowOTP(false);
        setShowSignup(true);
      }}
    />
  );
  }

  // Sign Up Page
  if (showSignup) {
    return (
      <SignUp
        onSignUp={(userData) => {
          setPendingSignup(userData);
          setShowSignup(false);
          setShowOTP(true);
        }}
        
        onGoToLogin={() => {
          setShowSignup(false);
          setShowLogin(true);
        }}
      />
    );
  }

  // Login Page
  if (showLogin) {
    return (
      <Login
        selectedRole={selectedRole}
        onLogin={handleLogin}
        onRoleChange={setSelectedRole}
        onGoToSignUp={() => {
          setShowLogin(false);
          setShowSignup(true);
        }}
      />
    );
  }

  // Admin Panel
  if (isLoggedIn && selectedRole === "admin") {
    return (
      <div className={`app ${theme}`}>
        <Navbar
          theme={theme}
          onThemeToggle={toggleTheme}
          onProfileClick={() => setAdminPage("Admin Dashboard")}
        />

        <div className="main-layout">
          <AdminSidebar
            onLogout={handleLogout}
            onNavigate={setAdminPage}
            activePage={adminPage}
          />

          <main className="main-content">

            <MobileMenu
              onNavigate={setAdminPage}
              menuItems={[
              "Admin Dashboard",
              "Manage Users",
              "Manage Share Items",
              "Manage Requests",
              "Manage Community",
              "Reports"
              ]}
            />
            {adminPage === "Admin Dashboard" ? (
              <AdminDashboard onNavigate={setAdminPage} />
            ) : adminPage === "Manage Users" ? (
              <ManageUsers />
            ) : adminPage === "Manage Share Items" ? (
              <ManageShareItems />
            ) : adminPage === "Manage Requests" ? (
              <ManageRequests />
            ) : adminPage === "Manage Community" ? (
              <ManageCommunity />
            ) : adminPage === "Reports" ? (
              <Reports />
            ) : (
              <div className="admin-dashboard">
                <h2>{adminPage}</h2>
                <p>This section will be added next.</p>
              </div>
            )}
          </main>
        </div>

        <LogoutModel
          isOpen={showLogout}
          onYes={confirmLogout}
          onNo={() => setShowLogout(false)}
        />
      </div>
    );
  }

  // User Panel
  if (isLoggedIn && selectedRole === "user") {
    return (
      <div className={`app ${theme}`}>
        <Navbar
          theme={theme}
          onThemeToggle={toggleTheme}
          onProfileClick={() => handleNavigate("My Profile")}
        />

        <div className="main-layout">
          <Sidebar
            onLogout={handleLogout}
            onNavigate={handleNavigate}
            activePage={activePage}
          />

          <main className="main-content">
            <MobileMenu onNavigate={handleNavigate} />

            {activePage === "Dashboard" && (
              <Dashboard onNavigate={handleNavigate} />
            )}

            {activePage === "Share Items" && <ShareItems />}
            {activePage === "Request Items" && <RequestItems />}
            {activePage === "Community" && <Community />}
            {activePage === "My Activities" && <MyActivities />}
            {activePage === "My Profile" && <MyProfile />}
          </main>
        </div>

        <LogoutModel
          isOpen={showLogout}
          onYes={confirmLogout}
          onNo={() => setShowLogout(false)}
        />
      </div>
    );
  }

  return null;
}

export default App;