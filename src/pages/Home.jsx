import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { GITHUB_API, GITHUB_USER, repoNotes } from "../data";
import { REPOS_URL } from "./Projects";
import { LanguageBadge, Spinner } from "../components";

export default function Home() {
  // Same useFetch hook as the other pages. The repos answer is shared with
  // the Projects page, so opening Projects afterwards costs no extra request.
  const user = useFetch(`${GITHUB_API}/users/${GITHUB_USER}`);
  const repos = useFetch(REPOS_URL);

  return (
    <div className="page">
      <section className="hero">
        <p className="eyebrow">Computer Engineering · Gachon University</p>
        <h1>
          Hi, I'm Dipika. <br />I build <em>simple, useful</em> websites.
        </h1>
        <p className="lead">
          This is my portfolio as a React single-page app. Pages switch without reloading,
          and my GitHub profile and projects load live from the GitHub API.
        </p>
        <div className="hero-buttons">
          <Link to="/projects" className="button primary">See my projects</Link>
          <Link to="/about" className="button secondary">About me</Link>
        </div>
      </section>

      {/* Live numbers from my GitHub profile */}
      {user.loading && <Spinner label="Loading my GitHub profile…" />}
      {user.data && (
        <ul className="stats">
          <li className="stat-avatar">
            <img src={user.data.avatar_url} alt={`${user.data.login} on GitHub`} width="64" height="64" />
            <span>@{user.data.login}</span>
          </li>
          <li>
            <strong>{user.data.followers}</strong>
            <span>GitHub followers</span>
          </li>
          <li>
            <strong>{user.data.public_repos}</strong>
            <span>Public repos</span>
          </li>
        </ul>
      )}
      {user.error && <p className="note">Couldn't load my GitHub numbers right now. {user.error.message}</p>}

      {/* My 3 most recently updated projects */}
      <section aria-labelledby="latest-title">
        <h2 id="latest-title" className="section-title">Latest projects</h2>
        {repos.loading && <Spinner label="Loading my latest projects…" />}
        {repos.error && <p className="note">Couldn't load my projects right now. {repos.error.message}</p>}
        {repos.data && (
          <ul className="project-grid">
            {repos.data.slice(0, 3).map((repo) => (
              <li key={repo.id}>
                <article className="project-card">
                  <h3>
                    <Link to={`/projects/${repo.name}`} className="card-link">{repo.name}</Link>
                  </h3>
                  <p>{repo.description || repoNotes[repo.name] || "No description yet."}</p>
                  <div className="repo-stats">
                    <LanguageBadge language={repo.language} />
                    <span title="Stars">★ {repo.stargazers_count}</span>
                    <span title="Forks">⑂ {repo.forks_count}</span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="home-links">
        <Link to="/explorer" className="home-card">
          <span className="eyebrow">Week 14 · Practice Challenge</span>
          <strong>GitHub Repo Explorer →</strong>
          <span>Look up anyone's GitHub repos.</span>
        </Link>
        <Link to="/practice" className="home-card">
          <span className="eyebrow">Weeks 13–14 · Exercises 1–4</span>
          <strong>Practice exercises →</strong>
          <span>Every exercise with its answer, code and a live demo.</span>
        </Link>
        <Link to="/courses" className="home-card">
          <span className="eyebrow">Week 13 · Practice Challenge</span>
          <strong>Course Catalog →</strong>
          <span>5 courses, each with its own detail page.</span>
        </Link>
      </section>
    </div>
  );
}
