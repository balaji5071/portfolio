// components/Projects.jsx (Corrected)

import React from "react";
// ❌ REMOVE THIS LINE: import { portfolioData } from "../data/portfolioData";

// 🚨 1. Accept 'data' as a prop
function Projects({ data }) {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      {/* 🚨 2. Use data.projects instead of portfolioData.projects */}
      {data.projects.map((project, index) => (
        <div key={project.id || index} className="project-card">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <a href={project.link} target="_blank">View the project</a>
        </div>
      ))}
    </section>
  );
}

export default Projects;