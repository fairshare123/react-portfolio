import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { GITHUB_API, GITHUB_USER, repoNotes } from "../data";
import { ErrorBox, LanguageBadge, Spinner, formatDate } from "../components";

export default function ProjectDetail() {
  const { name } = useParams(); // the repo name from /projects/:name
  const navigate = useNavigate();
  const location = useLocation();

  const repoUrl = `${GITHUB_API}/repos/${GITHUB_USER}/${name}`;
  const repo = useFetch(repoUrl);
  // Fetch 5 commits once; show 3 (homework) or 5 (code challenge)
  const commits = useFetch(`${repoUrl}/commits?per_page=5`);
  const [showCount, setShowCount] = useState(3);

  function goBack() {
    if (location.key === "default") navigate("/projects");
    else navigate(-1);
  }

  if (repo.loading) {
    return <div className="page narrow"><Spinner label={`Loading ${name} from GitHub…`} /></div>;
  }

  if (repo.error) {
    return (
      <div className="page narrow center">
        <h1 className="page-title">{repo.error.status === 404 ? "Repo not found" : "Couldn't load this repo"}</h1>
        <p className="lead">
          {repo.error.status === 404 ? `I don't have a repo called "${name}".` : repo.error.message}
        </p>
        <Link to="/projects" className="button primary">All projects</Link>
      </div>
    );
  }

  const r = repo.data;
  const live = r.homepage || (r.has_pages ? `https://${GITHUB_USER}.github.io/${r.name}/` : null);

  return (
    <div className="page narrow">
      <button type="button" className="back" onClick={goBack}>← Back</button>
      <article className="detail">
        <p className="eyebrow">GitHub repository</p>
        <h1>{r.name}</h1>
        <p className="lead">{r.description || repoNotes[r.name] || "No description yet."}</p>

        <dl className="facts">
          <div><dt>Language</dt><dd><LanguageBadge language={r.language} /></dd></div>
          <div><dt>Stars</dt><dd>★ {r.stargazers_count}</dd></div>
          <div><dt>Forks</dt><dd>⑂ {r.forks_count}</dd></div>
          <div><dt>Created</dt><dd>{formatDate(r.created_at)}</dd></div>
          <div><dt>Last updated</dt><dd>{formatDate(r.updated_at)}</dd></div>
          <div><dt>Open issues</dt><dd>{r.open_issues_count}</dd></div>
        </dl>

        {r.topics?.length > 0 && (
          <ul className="tech topics">
            {r.topics.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}

        <div className="detail-links">
          <a href={r.html_url} className="button secondary" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
          {live && <a href={live} className="button primary" target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
        </div>
      </article>

      <section className="commits" aria-labelledby="commits-title">
        <h2 id="commits-title">Last {showCount} commits</h2>
        {commits.loading && <Spinner label="Loading commits…" />}
        {commits.error && (
          <ErrorBox>{commits.error.status === 409 ? "This repo has no commits yet." : `Couldn't load commits. ${commits.error.message}`}</ErrorBox>
        )}
        {commits.data && (
          <ol className="commit-list">
            {commits.data.slice(0, showCount).map((c) => (
              <li key={c.sha}>
                <a href={c.html_url} target="_blank" rel="noopener noreferrer" className="commit-message">
                  {c.commit.message.split("\n")[0]}
                </a>
                <span className="commit-meta">
                  <code>{c.sha.slice(0, 7)}</code> · {c.commit.author?.name} · {formatDate(c.commit.author?.date)}
                </span>
              </li>
            ))}
          </ol>
        )}
        {commits.data && commits.data.length > 3 && (
          <button type="button" className="button secondary small more-commits" onClick={() => setShowCount(showCount === 3 ? 5 : 3)}>
            {showCount === 3 ? "Show the last 5 commits" : "Show only the last 3"}
          </button>
        )}
      </section>
    </div>
  );
}
