// All my projects live here (not hardcoded in the JSX).
// Every page reads from this one list.

// Shown in the header and footer of every page
export const STUDENT = { name: "Dipika Aryal", id: "202539456" };

export const GITHUB_USER = "fairshare123";
export const GITHUB_API = "https://api.github.com";

const SITE = "https://fairshare123.github.io";
const CODE = "https://github.com/fairshare123";

export const projects = [
  {
    id: 1,
    title: "FairShare",
    tagline: "Split group expenses fairly",
    description:
      "A group expense-splitting app. Create groups, split costs equally or by amount, percentage or shares, see who owes whom, and record settlements.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    course: "Personal project",
    code: `${CODE}/FairShare`,
  },
  {
    id: 2,
    title: "Campus Corner Shop",
    tagline: "React shopping cart",
    description:
      "Add products, change quantities with + and −, and the total updates from state. Uses real product photos.",
    tech: ["React", "useState", "CSS"],
    course: "Week 12 · Monday",
    live: `${SITE}/shopping-cart/`,
    code: `${CODE}/shopping-cart`,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    tagline: "Live weather with useEffect",
    description:
      "Search by city name or coordinates, or use your location. Fetches live data from Open-Meteo with a loading state and clear error messages.",
    tech: ["React", "useEffect", "API"],
    course: "Week 12 · Friday",
    live: `${SITE}/weather-dashboard/`,
    code: `${CODE}/weather-dashboard`,
  },
  {
    id: 4,
    title: "Student Profile Editor",
    tagline: "React forms with validation",
    description:
      "A controlled form with a 9-digit student ID check, a live bio counter, photo preview, skill tags and a profile preview card. Also has the Week 13 practice exercises.",
    tech: ["React", "Forms"],
    course: "Week 13 · Monday",
    live: `${SITE}/student-profile-editor/`,
    code: `${CODE}/student-profile-editor`,
  },
  {
    id: 5,
    title: "Book Search App",
    tagline: "Open Library search",
    description:
      "Searches the Open Library API, with sorting, pagination, loading and error messages, and a details view for each book.",
    tech: ["JavaScript", "API"],
    course: "Week 9 · Friday",
    live: `${SITE}/webpro-book-search/`,
    code: `${CODE}/webpro-book-search`,
  },
  {
    id: 6,
    title: "Portfolio Gallery",
    tagline: "React components and a filter",
    description: "ProjectCard, ProjectList and FilterBar components with a technology filter.",
    tech: ["React", "CSS"],
    course: "Week 11",
    live: `${SITE}/portfolio-gallery/`,
    code: `${CODE}/portfolio-gallery`,
  },
  {
    id: 7,
    title: "API Explorer Hub",
    tagline: "Live data from six public APIs",
    description: "One page that loads live data from six different public APIs using fetch.",
    tech: ["JavaScript", "API"],
    course: "Week 6",
    live: `${SITE}/Web_program_week2/week%206/task2.html`,
  },
  {
    id: 8,
    title: "Random Joke Fetcher",
    tagline: "fetch and async/await",
    description: "Week 6 practice with fetch and async/await: loads a random joke from the Official Joke API.",
    tech: ["JavaScript", "API"],
    course: "Week 6",
    live: `${SITE}/Web_program_week2/week%206/task1.html`,
  },
  {
    id: 9,
    title: "Neighbourly",
    tagline: "In progress",
    description:
      "A local community marketplace for students and residents around Gachon University: find services, buy and sell, borrow and lend, and meet language exchange partners.",
    tech: ["HTML", "CSS", "JavaScript"],
    course: "Personal project · in progress",
  },
];

export const about = {
  name: "Dipika Aryal",
  photo: `${process.env.PUBLIC_URL}/images/profile.jpg`,
  bio: [
    "Hi, I'm Dipika. I'm a second-year Computer Engineering student at Gachon University, currently in my 4th semester.",
    "My web development journey started in my Web Programming course with simple HTML pages. Week by week I moved on to CSS, JavaScript, APIs and, most recently, React. I like building things that are simple, useful and easy for everyone to use.",
    "Outside of web pages, I enjoy paintings, and I also like writing SQL queries.",
  ],
  education: [
    { label: "Studying", value: "Computer Engineering" },
    { label: "University", value: "Gachon University" },
    { label: "Year", value: "2nd year, 4th semester" },
  ],
  skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git & GitHub"],
  github: "https://github.com/fairshare123",
};

// Practice Challenge (Video Lecture): sample course data for the catalog.
// The first three come from the lecture; the last two are extra practice data.
export const courses = [
  { id: 1, title: "Web Programming", instructor: "Dr. Toshpulatov", credits: 3, summary: "HTML, CSS, JavaScript, APIs and React, building and publishing real websites." },
  { id: 2, title: "Database Systems", instructor: "Dr. Kim", credits: 3, summary: "Relational design, SQL queries, joins, indexes and transactions." },
  { id: 3, title: "Mobile App Dev", instructor: "Dr. Lee", credits: 2, summary: "Building mobile apps: layouts, navigation and device features." },
  { id: 4, title: "Data Structures", instructor: "Dr. Park", credits: 3, summary: "Lists, stacks, queues, trees, graphs and how to choose between them." },
  { id: 5, title: "Operating Systems", instructor: "Dr. Choi", credits: 3, summary: "Processes, threads, memory management and file systems." },
];

// My own short notes for repos, shown when a repo has no description on GitHub
export const repoNotes = {
  FairShare: "A group expense-splitting app: split costs, see who owes whom, and record settlements.",
  "Web_program_week2": "My main Web Programming portfolio with every weekly assignment from Week 2 onward.",
  "react-portfolio": "This site: my portfolio as a React app with React Router and live GitHub data.",
  "student-profile-editor": "Week 13 React forms: a profile editor with validation, photo preview and skill tags.",
  "weather-dashboard": "Week 12 live weather with useEffect and the Open-Meteo API.",
  "shopping-cart": "Week 12 React shopping cart with quantities and a live total.",
  "portfolio-gallery": "Week 11 React components with a technology filter.",
  "webpro-book-search": "Week 9 book search using the Open Library API.",
};
