import React, { useEffect, useState } from "react";
import axios from "axios";

function ManageCommunity() {
  const API_URL = "http://127.0.0.1:8000";

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [announcements, setAnnouncements] = useState([]);
  const [stats, setStats] = useState({
  members: 0,
  shared: 0,
  requests: 0
});
  const [loading, setLoading] = useState(false);

  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/community-announcements`
      );
      setAnnouncements(response.data);
    } catch (error) {
      console.error("Error loading announcements:", error);
    }
  };

  const fetchStats = async () => {
  try {
    const [usersResponse, sharedResponse, requestResponse] =
      await Promise.all([
        axios.get(`${API_URL}/users`),
        axios.get(`${API_URL}/share-items`),
        axios.get(`${API_URL}/request-items`)
      ]);

    setStats({
      members: usersResponse.data.users.length,
      shared: sharedResponse.data.length,
      requests: requestResponse.data.length
    });
  } catch (error) {
    console.error("Error loading community stats:", error);
  }
};

  useEffect(() => {
    fetchAnnouncements();
    fetchStats();
  }, []);

  const handlePublish = async (e) => {
    e.preventDefault();

    if (!title.trim() || !message.trim()) {
      alert("Please enter title and message");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${API_URL}/community-announcements`, {
        title,
        message
      });

      alert("Announcement published successfully!");

      setTitle("");
      setMessage("");

      fetchAnnouncements();
    } catch (error) {
      console.error("Publish error:", error);
      alert("Failed to publish announcement");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;

    try {
      await axios.delete(
        `${API_URL}/community-announcements/${id}`
      );

      alert("Announcement deleted successfully!");
      fetchAnnouncements();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete announcement");
    }
  };

  return (
    <div className="manage-community-page">

      <div className="manage-community-heading">
        <h1>Manage Community 🌐</h1>
        <p>Monitor and manage your ShareSphere community.</p>
      </div>

      <div className="community-stats">
        <div className="community-stat-card">
          <span>👥</span>
          <h3>Community Members</h3>
          <h2>
            {stats.members}
          </h2>
        </div>

        <div className="community-stat-card">
          <span>📦</span>
          <h3>Shared Items</h3>
          <h2>
            {stats.shared}
          </h2>
        </div>

        <div className="community-stat-card">
          <span>📩</span>
          <h3>Item Requests</h3>
          <h2>
            {stats.requests}
          </h2>
        </div>
      </div>

      {/* ADD ANNOUNCEMENT */}

      <div className="community-guidelines">
        <h2>📢 Add Community Announcement</h2>

        <form onSubmit={handlePublish}>
          <input
            type="text"
            placeholder="Announcement Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write announcement message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="4"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Publishing..." : "Publish Announcement"}
          </button>
        </form>
      </div>

      {/* ANNOUNCEMENT LIST */}

      <div className="community-guidelines">
        <h2>📋 Published Announcements</h2>

        {announcements.length === 0 ? (
          <p>No announcements available.</p>
        ) : (
          announcements.map((item) => (
            <div className="guideline-card" key={item.id}>
              <span>📢</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.message}</p>

                <button
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ORIGINAL GUIDELINES */}

      <div className="community-guidelines">
        <h2>🌟 Community Guidelines</h2>

        <div className="guideline-card">
          <span>🤝</span>
          <div>
            <h3>Share with Care</h3>
            <p>Share useful items and help people in your community.</p>
          </div>
        </div>

        <div className="guideline-card">
          <span>💙</span>
          <div>
            <h3>Respect Everyone</h3>
            <p>Treat every community member with kindness and respect.</p>
          </div>
        </div>

        <div className="guideline-card">
          <span>🔒</span>
          <div>
            <h3>Keep the Community Safe</h3>
            <p>Maintain genuine and responsible sharing activities.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default ManageCommunity;