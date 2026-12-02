// Small pieces shared by several pages

export function Spinner({ label = "Loading…" }) {
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden="true"></span>
      {label}
    </div>
  );
}

export function ErrorBox({ children }) {
  return (
    <div className="error-box" role="alert">
      {children}
    </div>
  );
}

// GitHub's usual colours for the language dots
const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  TypeScript: "#3178c6",
  Java: "#b07219",
};

export function LanguageBadge({ language }) {
  if (!language) return <span className="lang-badge muted">No language</span>;
  return (
    <span className="lang-badge">
      <span className="lang-dot" style={{ background: LANGUAGE_COLORS[language] || "#94a3b8" }} aria-hidden="true"></span>
      {language}
    </span>
  );
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
