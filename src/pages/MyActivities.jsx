import axios from "axios";
import React, { useState, useEffect, useMemo} from "react";

function MyActivities() {

  const [sharedItems, setSharedItems] = useState([]);
  const [requestedItems, setRequestedItems] = useState([]);

useEffect(() => {
  const fetchMyActivities = async () => {
    try {
      const userId = Number(localStorage.getItem("sharesphere-user-id"));

      console.log("MY ACTIVITIES USER ID:", userId);

      const sharedResponse = await axios.get(
        `http://127.0.0.1:8000/share-items/user/${userId}`
      );

      const requestResponse = await axios.get(
        `http://127.0.0.1:8000/request-items/user/${userId}`
      );

      console.log("MY ACTIVITIES USER ID:", userId);
      console.log("SHARED DATA:", sharedResponse.data);
      console.log("REQUEST DATA:", requestResponse.data);

      setSharedItems(sharedResponse.data);
      setRequestedItems(requestResponse.data);

    } catch (error) {
      console.error("Error loading my activities:", error);
    }
  };

  fetchMyActivities();
}, [localStorage.getItem("sharesphere-user-id")]);

  const summary = useMemo(() => [
    {
      id: 1,
      icon: "📦",
      count: sharedItems.length,
      title: "Items Shared"
    },
    {
      id: 2,
      icon: "📩",
      count: requestedItems.length,
      title: "Requests Made"
    },
    {
      id: 3,
      icon: "🎁",
      count: "03",
      title: "Items Received"
    },
    {
      id: 4,
      icon: "💚",
      count: "06",
      title: "People Helped"
    }
  ],[sharedItems, requestedItems]);

const activities = [
  ...sharedItems.map((item) => ({
    id: `shared-${item.id}`,
    icon: "📦",
    title: `${item.itemName} Shared`,
    description: `You shared ${item.itemName} with the community.`,
    date: item.created_at
      ? new Date(item.created_at).toLocaleDateString()
      : "Recently",
    status: "Shared"
  })),

  ...requestedItems.map((item) => ({
    id: `request-${item.id}`,
    icon: "📩",
    title: `${item.itemName} Requested`,
    description: `You requested ${item.itemName} from the community.`,
    date: item.created_at
      ? new Date(item.created_at).toLocaleDateString()
      : "Recently",
    status: "Requested"
  }))
];

  
  return (
    <div className="activities-page">

      {/* HEADING */}

      <div className="activities-heading">
        <h1>My Activities 📊</h1>
        <p>Track your sharing journey and community contributions.</p>
      </div>


      {/* WELCOME BANNER */}

      <div className="activities-banner">
        <div>
          <h2>Your Contributions Matter! 💚</h2>
          <p>
            Every small action creates a positive change.
            Keep sharing and helping your community!
          </p>
        </div>

        <span>🌱</span>
      </div>


      {/* SUMMARY */}

      <section className="activity-summary">

        <h2>Activity Overview</h2>

        <div className="summary-grid">

          {summary.map((item) => (

            <div className="summary-card" key={item.id}>

              <span>{item.icon}</span>

              <h2>{item.count}</h2>

              <p>{item.title}</p>

            </div>

          ))}

        </div>

      </section>


      {/* RECENT ACTIVITIES */}

      <section className="recent-activities">

        <h2>🕒 Recent Activities</h2>

        <div className="recent-activity-list">

          {activities.map((activity) => (

            <div className="recent-activity-card" key={activity.id}>

              <div className="recent-activity-icon">
                {activity.icon}
              </div>

              <div className="recent-activity-info">

                <h3>{activity.title}</h3>

                <p>{activity.description}</p>

                <span>{activity.date}</span>

              </div>

              <span
                className={`activity-status ${
                  activity.status === "Shared"
                    ? "completed"
                    : "pending"
                }`}
              >
                {activity.status}
              </span>

            </div>

          ))}

        </div>

      </section>


      {/* MOTIVATION CARD */}

      <div className="activity-motivation">

        <h2>Keep Making a Difference! 🌟</h2>

        <p>
          Share more, care more and inspire others
          to build a better community.
        </p>

      </div>

    </div>
  );
}

export default MyActivities;