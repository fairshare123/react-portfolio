import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { STUDENT } from "./data";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/explorer", label: "Explorer" },
  { to: "/courses", label: "Courses" },
  { to: "/practice", label: "Practice" },
  { to: "/contact", label: "Contact" },
];

// Shared layout: the nav and footer stay, and <Outlet /> shows the current page.
export default function Layout() {
  const { pathname } = useLocation();

  // Start each new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="site">
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main").focus(); }}>
        Skip to content
      </a>
      <header className="site-header">
        <div className="brand-block">
          <NavLink to="/" className="brand" end>
            Dipika <em>Aryal</em>
          </NavLink>
          <span className="student-id">Student ID {STUDENT.id}</span>
        </div>
        <nav aria-label="Main">
          <ul className="nav-links">
            {LINKS.map((link) => (
              <li key={link.to}>
                {/* NavLink adds class="active" when the URL matches */}
                <NavLink to={link.to} end={link.end}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" tabIndex="-1">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>{STUDENT.name} · Student ID {STUDENT.id} · Computer Engineering, Gachon University</p>
        <p>
          Web Programming · Weeks 13–14 · React Router + GitHub API ·{" "}
          <a href="https://fairshare123.github.io/Web_program_week2/" target="_blank" rel="noopener noreferrer">
            My main portfolio
          </a>
        </p>
      </footer>
    </div>
  );
}
