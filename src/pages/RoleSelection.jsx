import React from "react";

function RoleSelection({ onUserClick, onAdminClick }) {
return (
<div className="role-selection-page">
<div className="role-header">
<h1>🌐 ShareSphere</h1>
<p>Community Resource Sharing Platform</p>
<h2>Welcome to ShareSphere!</h2>
<p>Choose your panel to continue</p>
</div>

  <div className="role-cards">

    <div className="role-card user-role">
      <div className="role-icon">👥</div>
      <h2>User Panel</h2>
      <p>
        Share items, request items and connect
        with your community.
      </p>
      <button onClick={onUserClick}>
        Continue as User →
      </button>
    </div>

    <div className="role-card admin-role">
      <div className="role-icon">🛡️</div>
      <h2>Admin Panel</h2>
      <p>
        Manage users, shared items, requests
        and community activities.
      </p>
      <button onClick={onAdminClick}>
        Continue as Admin →
      </button>
    </div>

  </div>

  <p className="role-footer">
    Share More, Care More! 💙
  </p>
</div>

);
}

export default RoleSelection;