import React from "react";

function Sidebar({ onLogout, onNavigate, activePage }) {

  const menuItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "Share Items", icon: "📦" },
    { name: "Request Items", icon: "📩" },
    { name: "Community", icon: "👥" },
    { name: "My Activities", icon: "📊" },
    { name: "My Profile", icon: "👤" }
  ];

  return (
    <aside className="sidebar">

      <h3>MENU</h3>

      <ul>
        {menuItems.map((item, index) => (
          <li
            key={index}
            onClick={() => onNavigate(item.name)}
            className={`sidebar-menu-item ${
              activePage === item.name ? "active-menu" : ""
            }`}
          >
            <span className="sidebar-menu-icon">
              {item.icon}
            </span>

            <span>{item.name}</span>
          </li>
        ))}
      </ul>

      <button
        className="logout-btn"
        onClick={onLogout}
      >
        🚪 Logout
      </button>

    </aside>
  );
}

export default Sidebar;