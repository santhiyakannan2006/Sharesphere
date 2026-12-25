import React from "react";

function ProjectCard() {
  return (
    <div className="project-card">

      <h2>ShareSphere</h2>

      <p className="project-description">
        Community Resource Sharing Platform
      </p>

      <div className="project-user">
        <h3>Santhiya K</h3>
        <p>Project Developer</p>
      </div>

      <div className="project-icons">
        <span>🌍</span>
        <span>🤝</span>
        <span>📦</span>
        <span>💬</span>
      </div>

      <p className="project-tagline">
        Share More, Care More!
      </p>

    </div>
  );
}

export default ProjectCard;