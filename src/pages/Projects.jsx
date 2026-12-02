import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data";

const FILTERS = ["All", "React", "JavaScript", "API", "Node.js", "CSS"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const shown = filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <div className="page">
      <h1 className="page-title">Projects</h1>
      <p className="lead">Pick a technology to filter. Open any card to see the full details.</p>

      <div className="filters" role="group" aria-label="Filter by technology">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <p className="result-count" aria-live="polite">
        Showing {shown.length} of {projects.length}
      </p>

      <ul className="project-grid">
        {shown.map((project) => (
          <li key={project.id}>
            <Link to={`/projects/${project.id}`} className="project-card">
              <span className="eyebrow">{project.course}</span>
              <h2>{project.title}</h2>
              <p>{project.tagline}</p>
              <ul className="tech">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <span className="more">View details →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
