import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { GITHUB_API } from "../data";
import { ErrorBox, LanguageBadge, Spinner, formatDate } from "../components";

// Practice Challenge (Week 14 Video Lecture): GitHub Repository Explorer
export default function Explorer() {
  const [input, setInput] = useState("");
  const [username, setUsername] = useState(""); // only changes when the form is submitted
  const [language, setLanguage] = useState("All");

  const url = username ? `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?per_page=10&sort=updated` : null;
  const { data: repos, loading, error } = useFetch(url);

  function search(name) {
    const clean = name.trim();
    if (!clean) return;
    setInput(clean);
    setUsername(clean);
    setLanguage("All");
  }

  const languages = repos ? ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))] : ["All"];
  const shown = !repos ? [] : language === "All" ? repos : repos.filter((r) => r.language === language);

  return (
    <div className="page narrow">
      <p className="eyebrow">Practice Challenge · Week 14</p>
      <h1 className="page-title">GitHub Repo Explorer</h1>
      <p className="lead">Type any GitHub username to see their 10 most recently updated repos.</p>

      <form className="explorer-form" onSubmit={(e) => { e.preventDefault(); search(input); }}>
        <label htmlFor="gh-user" className="visually-hidden">GitHub username</label>
        <input id="gh-user" type="text" placeholder="GitHub username" value={input}
          onChange={(e) => setInput(e.target.value)} autoComplete="off" spellCheck="false" />
        <button type="submit" className="button primary">Search</button>
      </form>
      <p className="quick-try">
        Try:{" "}
        {["fairshare123", "muxiddin19", "octocat"].map((name) => (
          <button key={name} type="button" className="link-button" onClick={() => search(name)}>{name}</button>
        ))}
      </p>

      {loading && <Spinner label={`Loading ${username}'s repos…`} />}
      {error && (
        <ErrorBox>
          {error.status === 404 ? `There's no GitHub user called "${username}". Check the spelling.` : error.message}
        </ErrorBox>
      )}

      {repos && (
        <>
          <div className="explorer-bar">
            <p className="result-count" aria-live="polite">
              {repos.length === 0 ? `${username} has no public repos.` : `${shown.length} repos from ${username}`}
            </p>
            {repos.length > 0 && (
              <label className="lang-select">
                Language{" "}
                <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                  {languages.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </label>
            )}
          </div>
          <ul className="repo-list">
            {shown.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="repo-card">
                  <strong>{repo.name} ↗</strong>
                  <span className="repo-desc">{repo.description || "No description."}</span>
                  <span className="repo-stats">
                    <span>⭐ {repo.stargazers_count}</span>
                    <LanguageBadge language={repo.language} />
                    <span className="updated">Updated {formatDate(repo.updated_at)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
