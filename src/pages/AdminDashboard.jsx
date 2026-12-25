import React from "react";

function AdminDashboard({ onNavigate }) {
  const users = JSON.parse(
    localStorage.getItem("sharesphere-users") || "[]"
  );

  const sharedItems = JSON.parse(
    localStorage.getItem("sharedItems") || "[]"
  );

  const requests = JSON.parse(
    localStorage.getItem("requestedItems") || "[]"
  );

  return (
    <div className="admin-dashboard">

      <div className="admin-welcome">
        <h1>Welcome, Admin! 🛡️</h1>
        <p>Manage your ShareSphere community from one place.</p>
      </div>

      <div className="admin-stats">

        <div className="admin-stat-card">
          <span>👥</span>
          <h3>Total Users</h3>
          <h2>{users.length}</h2>
        </div>

        <div className="admin-stat-card">
          <span>📦</span>
          <h3>Shared Items</h3>
          <h2>{sharedItems.length}</h2>
        </div>

        <div className="admin-stat-card">
          <span>📩</span>
          <h3>Total Requests</h3>
          <h2>{requests.length}</h2>
        </div>

      </div>

      <div className="admin-quick-actions">
        <h2>Quick Management</h2>

        <div className="admin-action-grid">

          <button onClick={() => onNavigate("Manage Users")}>
            👥 Manage Users
          </button>

          <button onClick={() => onNavigate("Manage Share Items")}>
            📦 Manage Shared Items
          </button>

          <button onClick={() => onNavigate("Manage Requests")}>
            📩 Manage Requests
          </button>

          <button onClick={() => onNavigate("Manage Community")}>
            🌐 Manage Community
          </button>

        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;