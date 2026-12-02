import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { projects } from "../data";

export default function ProjectDetail() {
  const { id } = useParams(); // a string, e.g. "3"
  const navigate = useNavigate();
  const location = useLocation();
  const project = projects.find((p) => p.id === Number(id));

  // Go back one page; if this page was opened directly, go to the list instead
  function goBack() {
    if (location.key === "default") navigate("/projects");
    else navigate(-1);
  }

  if (!project) {
    return (
      <div className="page narrow center">
        <h1 className="page-title">Project not found</h1>
        <p className="lead">There is no project with id "{id}".</p>
        <Link to="/projects" className="button primary">All projects</Link>
      </div>
    );
  }

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="page narrow">
      <button type="button" className="back" onClick={goBack}>← Back</button>
      <article className="detail">
        <p className="eyebrow">{project.course}</p>
        <h1>{project.title}</h1>
        <p className="lead">{project.description}</p>
        <ul className="tech">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="detail-links">
          {project.live && (
            <a href={project.live} className="button primary" target="_blank" rel="noopener noreferrer">Live site ↗</a>
          )}
          {project.code && (
            <a href={project.code} className="button secondary" target="_blank" rel="noopener noreferrer">Source code ↗</a>
          )}
          {!project.live && !project.code && <p className="note">Links coming soon.</p>}
        </div>
      </article>
      <Link to={`/projects/${next.id}`} className="next-link">
        Next project: {next.title} →
      </Link>
    </div>
  );
}
