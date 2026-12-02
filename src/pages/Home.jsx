import { Link } from "react-router-dom";
import { projects, about } from "../data";

export default function Home() {
  // Stats are counted from data.js, so they update by themselves
  const techCount = new Set(projects.flatMap((p) => p.tech)).size;

  return (
    <div className="page">
      <section className="hero">
        <p className="eyebrow">Computer Engineering · Gachon University</p>
        <h1>
          Hi, I'm Dipika. <br />I build <em>simple, useful</em> websites.
        </h1>
        <p className="lead">
          This is my portfolio rebuilt as a React single-page app with React Router.
          Every page here loads without a full page refresh.
        </p>
        <div className="hero-buttons">
          <Link to="/projects" className="button primary">See my projects</Link>
          <Link to="/about" className="button secondary">About me</Link>
        </div>
      </section>

      <ul className="stats">
        <li>
          <strong>{projects.length}</strong>
          <span>Projects</span>
        </li>
        <li>
          <strong>{techCount}</strong>
          <span>Technologies used</span>
        </li>
        <li>
          <strong>4th</strong>
          <span>Semester at Gachon</span>
        </li>
      </ul>

      <section className="home-links">
        <Link to="/courses" className="home-card">
          <span className="eyebrow">Practice Challenge</span>
          <strong>Course Catalog →</strong>
          <span>5 courses, each with its own detail page.</span>
        </Link>
        <Link to="/practice" className="home-card">
          <span className="eyebrow">Practice Exercises 1–4</span>
          <strong>React Router practice →</strong>
          <span>Link vs a, useParams, navigate and Outlet.</span>
        </Link>
        <a href={about.github} className="home-card" target="_blank" rel="noopener noreferrer">
          <span className="eyebrow">GitHub</span>
          <strong>fairshare123 ↗</strong>
          <span>All my code for this course.</span>
        </a>
      </section>
    </div>
  );
}
