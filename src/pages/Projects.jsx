import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { GITHUB_API, GITHUB_USER, repoNotes } from "../data";
import { ErrorBox, LanguageBadge, Spinner, formatDate } from "../components";

// As in the slide: my 10 most recently updated repos
export const REPOS_URL = `${GITHUB_API}/users/${GITHUB_USER}/repos?sort=updated&per_page=10`;

// Filter buttons from the slide: Show all | JavaScript | CSS | Python
const LANGUAGES = ["All", "JavaScript", "CSS", "Python"];

export default function Projects() {
  const { data: repos, loading, error } = useFetch(REPOS_URL);
  const [language, setLanguage] = useState("All");

  // useState + .filter on the repos array
  const shown = !repos ? [] : language === "All" ? repos : repos.filter((r) => r.language === language);

  return (
    <div className="page">
      <h1 className="page-title">Projects</h1>
      <p className="lead">
        My 10 most recently updated repos, loaded live from my GitHub account <strong>@{GITHUB_USER}</strong>. Open a card for details and recent commits.
      </p>

      {loading && <Spinner label="Loading my repos from GitHub…" />}
      {error && <ErrorBox>Couldn't load my repos. {error.message}</ErrorBox>}

      {repos && (
        <>
          <div className="filters" role="group" aria-label="Filter by language">
            {LANGUAGES.map((lang) => (
              <button key={lang} type="button" aria-pressed={language === lang} onClick={() => setLanguage(lang)}>
                {lang === "All" ? "Show all" : lang}
              </button>
            ))}
          </div>
          <p className="result-count" aria-live="polite">
            Showing {shown.length} of {repos.length} repos
          </p>
          {shown.length === 0 && <p className="note">None of my 10 newest repos use {language} yet.</p>}

          <ul className="project-grid">
            {shown.map((repo) => {
              const live = repo.homepage || (repo.has_pages ? `https://${GITHUB_USER}.github.io/${repo.name}/` : null);
              return (
                <li key={repo.id}>
                  <article className="project-card">
                    <h2>
                      <Link to={`/projects/${repo.name}`} className="card-link">{repo.name}</Link>
                    </h2>
                    <p>{repo.description || repoNotes[repo.name] || "No description yet."}</p>
                    {repo.topics?.length > 0 && (
                      <ul className="tech">
                        {repo.topics.map((t) => <li key={t}>{t}</li>)}
                      </ul>
                    )}
                    <div className="repo-stats">
                      <LanguageBadge language={repo.language} />
                      <span title="Stars">★ {repo.stargazers_count}</span>
                      <span title="Forks">⑂ {repo.forks_count}</span>
                      <span className="updated">Updated {formatDate(repo.updated_at)}</span>
                    </div>
                    <div className="card-actions">
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                      {live && <a href={live} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
