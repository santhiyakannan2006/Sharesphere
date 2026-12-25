import axios from "axios";
import React, { useEffect, useState } from "react";

function Community() {

  const [adminAnnouncements, setAdminAnnouncements] = useState([]);
  const [members, setMembers] = useState([]);
  const [activities,setActivities] = useState([]);
  const [stats, setStats] = useState({
  members: 0,
  shared: 0,
  requests: 0
  });

  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/community-announcements"
      );

      setAdminAnnouncements(response.data);
    } catch (error) {
      console.error("Error loading community announcements:", error);
    }
  };

  const fetchMembers = async () => {
  try {
    const response = await axios.get(
      "http://127.0.0.1:8000/users"
    );

    console.log("Members API:",response.data);

    setMembers(response.data.users);
  } catch (error) {
    console.error("Error loading community members:", error);
  }
  };

  const fetchStats = async () => {
  try {
    const [usersResponse, sharedResponse, requestResponse] =
      await Promise.all([
        axios.get("http://127.0.0.1:8000/users"),
        axios.get("http://127.0.0.1:8000/share-items"),
        axios.get("http://127.0.0.1:8000/request-items")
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

  const fetchActivities = async () => {
  try {
    const [sharedResponse, requestResponse] = await Promise.all([
      axios.get("http://127.0.0.1:8000/share-items"),
      axios.get("http://127.0.0.1:8000/request-items")
    ]);

    const sharedActivities = sharedResponse.data.map((item) => ({
      id: `shared-${item.id}`,
      name: `${item.itemName} - Shared`,
      description: item.description || item.category || "Item shared with the community",
      icon: "📦"
    }));

    const requestedActivities = requestResponse.data.map((item) => ({
      id: `request-${item.id}`,
      name: `${item.itemName} - Requested`,
      description: item.reason || item.category || "Item requested by a community member",
      icon: "🙋"
    }));

    setActivities([...sharedActivities, ...requestedActivities]);

  } catch (error) {
    console.error("Error loading community activities:", error);
  }
  };

  useEffect(() => {
    fetchAnnouncements();
    fetchMembers();
    fetchActivities();
    fetchStats();
    
  }, []);

  const announcements = [
    {
      id: 1,
      title: "Welcome to ShareSphere! 🎉",
      description: "Join our community and share useful items with people around you.",
      date: "Today"
    },
    {
      id: 2,
      title: "Sharing is Caring 💚",
      description: "Give your unused items a new life by sharing them with others.",
      date: "Yesterday"
    }
  ];

  return (
    <div className="community-page">
      {/* COMMUNITY HEADING */}

<div className="community-heading">
  <h1>Community 🌍</h1>
  <p>
    Connect, share and grow together with your community!
  </p>
</div>

{/* WELCOME BANNER */}

<div className="community-banner">
  <div>
    <h2>Welcome to Our Community! 💚</h2>
    <p>
      Together we can make a difference by sharing resources
      and helping each other.
    </p>
  </div>

  <span>🤝</span>
</div>

    <div className="community-stats">

      <div className="community-stat-card">
      <span>👥</span>
      <h2>{stats.members}</h2>
      <p>Community Members</p>
      </div>

      <div className="community-stat-card">
      <span>📦</span>
      <h2>{stats.shared}</h2>
      <p>Items Shared</p>
      </div>

      <div className="community-stat-card">
      <span>💚</span>
      <h2>{stats.requests}</h2>
      <p>Requests Made</p>
      </div>

    </div>

      {/* COMMUNITY ANNOUNCEMENTS */}

      <section className="community-section">

        <h2>📢 Community Announcements</h2>

        <div className="announcement-list">

          {adminAnnouncements.map((item) => (

            <div className="announcement-card" key={`admin-${item.id}`}>

              <div>
                <h3>📢 {item.title}</h3>
                <p>{item.message}</p>
              </div>

              <span>
                {item.created_at
                  ? new Date(item.created_at).toLocaleDateString()
                  : "Latest"}
              </span>

            </div>

          ))}

          {announcements.map((announcement) => (

            <div className="announcement-card" key={announcement.id}>

              <div>
                <h3>{announcement.title}</h3>
                <p>{announcement.description}</p>
              </div>

              <span>{announcement.date}</span>

            </div>

          ))}

        </div>

      </section>

      {/* COMMUNITY ACTIVITIES */}

      <section className="community-section">

        <h2>🌟 Community Activities</h2>

        <div className="activity-list">

          {activities.map((activity) => (

            <div className="activity-card" key={activity.id}>

              <span className="activity-icon">
                {activity.icon}
              </span>

              <h3>{activity.name}</h3>

              <p>{activity.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* COMMUNITY MEMBERS */}

      <section className="community-section">

        <h2>👥 Our Community Members</h2>

        <div className="member-list">

          {members.map((member) => (

            <div className="member-card" key={member.id}>

              <div className="member-icon">👤
              </div>

              <h3>{member.name}</h3>

              <p>Community Member</p>

            </div>

          ))}

        </div>

      </section>

      {/* BOTTOM MESSAGE */}

      <div className="community-footer">
        <h2>Sharing Makes Our Community Stronger! 💚</h2>
        <p>Be kind. Share more. Help others.</p>
      </div>

    </div>
  );
}

export default Community;