import React from "react";
import "./Project.css";

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="project-list">
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>React bilan yaratilgan portfolio.</p>
        </div>

        <div className="project-card">
          <h3>Todo App</h3>
          <p>LocalStorage ishlatadi.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
