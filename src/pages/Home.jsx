import { Link } from "react-router-dom";
import { projects } from "../data";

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
          This is my portfolio as a React single-page app. Pages switch without reloading,
          and my Projects and About pages load live data from the GitHub API.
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
        <Link to="/explorer" className="home-card">
          <span className="eyebrow">Week 14 · Practice Challenge</span>
          <strong>GitHub Repo Explorer →</strong>
          <span>Look up anyone's GitHub repos.</span>
        </Link>
        <Link to="/courses" className="home-card">
          <span className="eyebrow">Week 13 · Practice Challenge</span>
          <strong>Course Catalog →</strong>
          <span>5 courses, each with its own detail page.</span>
        </Link>
        <Link to="/practice" className="home-card">
          <span className="eyebrow">Weeks 13–14 · Exercises 1–4</span>
          <strong>Practice exercises →</strong>
          <span>React Router and API integration answers with live demos.</span>
        </Link>
      </section>
    </div>
  );
}
