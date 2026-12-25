import React from "react";
import ProjectCard from "../components/ProjectCard";
import DashboardCarousel from "../components/DashboardCarousel";

function Dashboard({onNavigate}) {

  const impactData = [
    {
      id: 1,
      icon: "📦",
      count: "12",
      title: "Items Shared",
      description: "Things you've shared"
    },
    {
      id: 2,
      icon: "🤝",
      count: "08",
      title: "Requests",
      description: "Community requests"
    },
    {
      id: 3,
      icon: "💚",
      count: "10",
      title: "People Helped",
      description: "People you've supported"
    },
    {
      id: 4,
      icon: "👥",
      count: "120+",
      title: "Community Members",
      description: "Growing together"
    }
  ];

  const highlights = [
    {
      id: 1,
      icon: "📚",
      title: "Share Your Items",
      description: "Give unused items a new purpose."
    },
    {
      id: 2,
      icon: "📩",
      title: "Request What You Need",
      description: "Let your community help you."
    },
    {
      id: 3,
      icon: "🌍",
      title: "Build Connections",
      description: "Connect and grow together."
    }
  ];

  return (
    <div className="dashboard">

      {/* WELCOME SECTION */}

      <div className="welcome-section">
        <div>
          <h1>Welcome to ShareSphere! 🌐</h1>
          <p>
            Every little share makes a big difference.
            Together, we can build a better community!
          </p>
        </div>

        <span>💚</span>
      </div>

      {/* DASHBOARD CAROUSEL */}
      <DashboardCarousel onNavigate={onNavigate} />

      {/* PROJECT CARD */}

      <div className="dashboard-project">
        <ProjectCard />
      </div>


      {/* COMMUNITY IMPACT */}

      <div className="impact-section">

        <h2>Your Community Impact 💙</h2>

        <p className="impact-subtitle">
          See how your contributions make a difference.
        </p>

        <div className="impact-cards">

          {impactData.map((item) => (

            <div className="impact-card" key={item.id}>

              <span>{item.icon}</span>

              <h2>{item.count}</h2>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </div>


      {/* COMMUNITY HIGHLIGHTS */}

      <div className="dashboard-highlights">

        <h2>Explore ShareSphere ✨</h2>

        <p>Discover different ways to help your community.</p>

        <div className="highlight-cards">

          {highlights.map((item) => (

            <div
              className="highlight-card"
              key={item.id}
              onClick={() =>
                onNavigate(
                item.id === 1
                  ? "Share Items"
                  : item.id === 2
                  ? "Request Items"
                  : "Community"
              )
             }
             style={{ cursor: "pointer" }}
            >

              <span>{item.icon}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </div>


      {/* BOTTOM MESSAGE */}

      <div className="community-message">

        <h2>Small Shares, Big Smiles! ✨</h2>

        <p>
          Share what you have.
          Help someone who needs it.
          Build a better community together!
        </p>

      </div>

    </div>
  );
}

export default Dashboard;