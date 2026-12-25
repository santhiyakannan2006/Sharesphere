import React from "react";

function AdminSidebar({ onNavigate, onLogout, activePage }) {
const menuItems = [
{ name: "Admin Dashboard", icon: "🏠" },
{ name: "Manage Users", icon: "👥" },
{ name: "Manage Share Items", icon: "📦" },
{ name: "Manage Requests", icon: "📩" },
{ name: "Manage Community", icon: "🌐" },
{ name: "Reports", icon: "📊" }
];

return (
<aside className="admin-sidebar">
<div className="admin-sidebar-title">
<h2>🛡️ Admin Panel</h2>
<p>ShareSphere</p>
</div>

  <ul>
    {menuItems.map((item) => (
      <li
        key={item.name}
        className={activePage === item.name ? "active" : ""}
        onClick={() => onNavigate(item.name)}
      >
        <span>{item.icon}</span>
        {item.name}
      </li>
    ))}
  </ul>

  <button className="admin-logout-btn" onClick={onLogout}>
    🚪 Logout
  </button>
</aside>

);
}

export default AdminSidebar;