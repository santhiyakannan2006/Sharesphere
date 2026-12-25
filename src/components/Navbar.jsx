import React, { useState } from "react";

function Navbar({ theme, onThemeToggle, onProfileClick }) {

const [showNotifications, setShowNotifications] = useState(false);

const notifications = [
"📦 New item shared successfully!",
"📩 Your item request has been submitted.",
"👥 Welcome to ShareSphere Community!"
];

return (
<nav className="navbar">

  <div className="navbar-left">
  <h2>🌐 ShareSphere</h2>
  <p className="navbar-tagline">
    Share More, Care More – Building a Better Community.
  </p>
  </div>

  <div className="navbar-right">

    <div className="notification-container">

      <button onClick={() => setShowNotifications(!showNotifications)}>
        🔔
      </button>

      {showNotifications && (
        <div className="notification-box">
          <h3>Notifications</h3>

          {notifications.map((item, index) => (
            <p key={index}>{item}</p>
          ))}

        </div>
      )}

    </div>

    <button onClick={onThemeToggle}>
      {theme === "light" ? "🌙" : "☀️"}
    </button>

    <button onClick={onProfileClick}>👤</button>

  </div>

</nav>

);
}

export default Navbar;