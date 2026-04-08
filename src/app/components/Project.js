"use client";

import ProjectCard from "./ProjectCard";
import { useState } from "react";


export default function Project({ projects = [] }) {

    const [showAll, setShowAll] = useState(false);
    const visibleProjects = showAll ? projects : projects.slice(0, 6);

  return(
  <section id="projects" className="projects">

    <div className="container">

      <div className="projects-header">
        <div>
          <p className="section-label reveal">What I've built</p>
          <h2 className="section-heading reveal">Selected <em>work</em></h2>
        </div>

        <a href="https://github.com/Dicky-Sihite" target="_blank" className="see-all reveal">
          All projects
          <span className="see-all-arrow">↗</span>
        </a>
      </div>

      {/* grid project */}
      <div className="project-grid">

        {visibleProjects?.map((project, index) => (
          <ProjectCard
            key={project._id}
            project={project}
            number={index + 1}
          />
        ))}
        </div>
        <div className="show-more-container">
        {projects.length > 6 && (
        <div>
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn-primary"
          >
            {showAll ? "Hide Projects" : "Show More"}
          </button>
        </div>
          )}
          
        </div>


    </div>

  </section>
  );
}