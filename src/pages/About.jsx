import { about } from "../data";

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
