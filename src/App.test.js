import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { clearFetchCache } from "./hooks/useFetch";

// Fake GitHub answers, shaped like the real API, so tests run offline
const REPOS = [
  { id: 1, name: "weather-dashboard", description: null, language: "JavaScript", stargazers_count: 2, forks_count: 0,
    html_url: "https://github.com/fairshare123/weather-dashboard", homepage: "", has_pages: true, topics: ["react"], updated_at: "2026-12-02T03:00:00Z" },
  { id: 2, name: "Web_program_week2", description: "Weekly work", language: "HTML", stargazers_count: 0, forks_count: 1,
    html_url: "https://github.com/fairshare123/Web_program_week2", homepage: null, has_pages: true, topics: [], updated_at: "2026-12-01T03:00:00Z" },
  { id: 3, name: "FairShare", description: null, language: "JavaScript", stargazers_count: 1, forks_count: 0,
    html_url: "https://github.com/fairshare123/FairShare", homepage: null, has_pages: false, topics: [], updated_at: "2026-11-01T03:00:00Z" },
];
const USER = { login: "fairshare123", name: "Dipika Aryal", avatar_url: "https://avatars.example/u.png", bio: null,
  followers: 3, following: 4, public_repos: 12, html_url: "https://github.com/fairshare123" };
const REPO = { ...REPOS[0], created_at: "2026-12-01T00:00:00Z", open_issues_count: 0 };
const COMMITS = [1, 2, 3, 4, 5].map((n) => ({
  sha: `abc${n}def0000`, html_url: `https://github.com/c/${n}`,
  commit: { message: `Commit number ${n}\n\nmore text`, author: { name: "Dipika", date: "2026-12-02T03:00:00Z" } },
}));

const ok = (body) => Promise.resolve({ ok: true, status: 200, json: async () => body, headers: { get: () => null } });
const fail = (status) => Promise.resolve({ ok: false, status, json: async () => ({}), headers: { get: () => null } });

function mockGitHub(overrides = {}) {
  jest.spyOn(global, "fetch").mockImplementation((url) => {
    for (const [part, res] of Object.entries(overrides)) if (url.includes(part)) return res();
    if (url.includes("/commits")) return ok(COMMITS);
    if (url.includes("/repos/fairshare123/weather-dashboard")) return ok(REPO);
    if (url.includes("/repos/fairshare123/")) return fail(404);
    if (url.includes("/users/fairshare123/repos")) return ok(REPOS);
    if (url.includes("/users/fairshare123")) return ok(USER);
    if (url.includes("/users/octocat/repos")) return ok(REPOS.slice(1));
    if (url.includes("/users/")) return fail(404);
    if (url.includes("jsonplaceholder")) return ok({ id: 1, title: "sunt aut facere" });
    return fail(500);
  });
}

function renderAt(path) {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

beforeEach(() => clearFetchCache());
afterEach(() => jest.restoreAllMocks());

test("projects load from GitHub and filter by language", async () => {
  mockGitHub();
  renderAt("/projects");
  expect(screen.getByText("Loading my repos from GitHub…")).toBeInTheDocument();
  expect(await screen.findByText("Showing 3 of 3 repos")).toBeInTheDocument();
  // no GitHub description → my note from data.js
  expect(screen.getByText(/Week 12 live weather/)).toBeInTheDocument();
  // has_pages → live demo link; FairShare has no Pages site, so 2 links for 3 repos
  expect(screen.getAllByRole("link", { name: "Live demo ↗" })).toHaveLength(2);

  // the four filter buttons from the slide
  ["Show all", "JavaScript", "CSS", "Python"].forEach((name) => expect(screen.getByRole("button", { name })).toBeInTheDocument());
  fireEvent.click(screen.getByRole("button", { name: "JavaScript" }));
  expect(screen.getByText("Showing 2 of 3 repos")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Python" }));
  expect(screen.getByText("None of my 10 newest repos use Python yet.")).toBeInTheDocument();
  // the request asks for 10 repos, sorted by last update
  expect(global.fetch.mock.calls.some(([url]) => url.includes("/repos?sort=updated&per_page=10"))).toBe(true);
});

test("rate limit shows a friendly error", async () => {
  mockGitHub({ "/users/fairshare123/repos": () => fail(403) });
  renderAt("/projects");
  expect(await screen.findByText(/rate limit was reached/)).toBeInTheDocument();
});

test("/projects/:name shows repo info and the last 3 commits", async () => {
  mockGitHub();
  renderAt("/projects/weather-dashboard");
  expect(await screen.findByRole("heading", { level: 1, name: "weather-dashboard" })).toBeInTheDocument();
  expect(await screen.findAllByText(/^Commit number/)).toHaveLength(3);
  fireEvent.click(screen.getByRole("button", { name: "Show the last 5 commits" }));
  expect(screen.getAllByText(/^Commit number/)).toHaveLength(5);
  expect(screen.getByRole("heading", { name: "Last 5 commits" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Live demo ↗" })).toHaveAttribute("href", "https://fairshare123.github.io/weather-dashboard/");
});

test("unknown repo name shows not found", async () => {
  mockGitHub();
  renderAt("/projects/no-such-repo");
  expect(await screen.findByRole("heading", { name: "Repo not found" })).toBeInTheDocument();
});

test("About shows avatar, bio and followers from GitHub", async () => {
  mockGitHub();
  renderAt("/about");
  expect(await screen.findByText("No bio on my GitHub profile yet.")).toBeInTheDocument();
  const card = screen.getByRole("region", { name: "Dipika Aryal" });
  expect(within(card).getByText("3")).toBeInTheDocument();
  expect(within(card).getByRole("img")).toHaveAttribute("src", "https://avatars.example/u.png");
});

test("Explorer searches a user, filters by language, and handles 404", async () => {
  mockGitHub();
  renderAt("/explorer");
  fireEvent.change(screen.getByLabelText("GitHub username"), { target: { value: "nobody-here-xyz" } });
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  expect(await screen.findByText(/There's no GitHub user called "nobody-here-xyz"/)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "fairshare123" }));
  expect(await screen.findByText("3 repos from fairshare123")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "JavaScript" } });
  expect(screen.getByText("2 repos from fairshare123")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /FairShare/ })).toHaveAttribute("href", "https://github.com/fairshare123/FairShare");
});

test("Week 14 Exercise 2 loads post #1", async () => {
  mockGitHub();
  renderAt("/practice");
  expect(await screen.findByText("sunt aut facere")).toBeInTheDocument();
});

test("Week 13 pages still work: nav, contact, courses, 404", () => {
  const log = jest.spyOn(console, "log").mockImplementation(() => {});
  mockGitHub();
  renderAt("/contact");
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Minji" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "minji@gachon.ac.kr" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hi" } });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
  expect(screen.getByRole("heading", { name: "Thank you, Minji!" })).toBeInTheDocument();
  expect(log).toHaveBeenCalled();

  fireEvent.click(screen.getByRole("link", { name: "Courses" }));
  expect(screen.getByRole("link", { name: "Courses" })).toHaveClass("active");
  fireEvent.click(screen.getByText("Database Systems"));
  expect(screen.getByText("Dr. Kim")).toBeInTheDocument();
});

test("home shows live GitHub numbers, my 3 newest projects, and my student ID", async () => {
  mockGitHub();
  renderAt("/");
  expect(await screen.findByText("GitHub followers")).toBeInTheDocument();
  expect(screen.getByText("12")).toBeInTheDocument();
  const latest = screen.getByRole("region", { name: "Latest projects" });
  expect(await within(latest).findAllByRole("link")).toHaveLength(3);
  expect(screen.getAllByText(/Student ID 202539456/).length).toBeGreaterThanOrEqual(2);
});

test("Week 14 exercises 1 and 3 have live demos", async () => {
  mockGitHub();
  renderAt("/practice");
  fireEvent.click(screen.getByRole("button", { name: "Call an async callback" }));
  expect(screen.getByText(/React can't call a Promise/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Call a normal callback" }));
  expect(screen.getByText(/React can call this as the cleanup/)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText(/Try JSON.parse/), { target: { value: "{bad json" } });
  expect(screen.getByText(/^✗/)).toBeInTheDocument();
});
