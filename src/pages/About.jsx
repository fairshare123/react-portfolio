import { about, GITHUB_API, GITHUB_USER } from "../data";
import { useFetch } from "../hooks/useFetch";
import { ErrorBox, Spinner } from "../components";

function GitHubProfile() {
  const { data: user, loading, error } = useFetch(`${GITHUB_API}/users/${GITHUB_USER}`);

  if (loading) return <Spinner label="Loading my GitHub profile…" />;
  if (error) return <ErrorBox>Couldn't load my GitHub profile. {error.message}</ErrorBox>;

  return (
    <section className="github-card" aria-labelledby="gh-title">
      <img src={user.avatar_url} alt={`${user.login} on GitHub`} width="96" height="96" />
      <div className="github-info">
        <p className="eyebrow">Live from GitHub</p>
        <h2 id="gh-title">{user.name || user.login}</h2>
        <p className="gh-login">@{user.login}</p>
        <p className="gh-bio">{user.bio || "No bio on my GitHub profile yet."}</p>
        <ul className="gh-stats">
          <li><strong>{user.followers}</strong> followers</li>
          <li><strong>{user.following}</strong> following</li>
          <li><strong>{user.public_repos}</strong> public repos</li>
        </ul>
        <a href={user.html_url} target="_blank" rel="noopener noreferrer">Open my GitHub ↗</a>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div className="page">
      <h1 className="page-title">About me</h1>
      <div className="about-grid">
        <img className="about-photo" src={about.photo} alt={about.name} width="160" height="160" />
        <div>
          {about.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <GitHubProfile />

      <h2>Education</h2>
      <dl className="facts">
        {about.education.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>

      <h2>Skills</h2>
      <ul className="chips">
        {about.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
