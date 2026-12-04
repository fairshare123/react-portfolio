# Dipika Aryal · React Portfolio (Weeks 13–14)

**Student:** Dipika Aryal · **Student ID:** 202539456 · Computer Engineering, Gachon University
**Course:** Web Programming (K0126_002)

**Live site:** https://fairshare123.github.io/react-portfolio/

My portfolio as a React single-page app. Week 13 Friday added React Router. Week 14 Monday connected it to the GitHub REST API, so my projects and profile load live.

Built with Create React App, React 19 and React Router v6, and deployed to GitHub Pages with `gh-pages`.

## Pages

| Route | What it shows | API request |
| --- | --- | --- |
| `#/` | Home: my GitHub avatar, followers and public repos, plus my 3 most recently updated projects | `/users/fairshare123`, `/users/fairshare123/repos?sort=updated&per_page=10` |
| `#/projects` | My 10 most recently updated repos as cards: name, description, language badge, stars, forks, topics, GitHub link and live demo link. Filter buttons: **Show all · JavaScript · CSS · Python** (`useState` + `.filter`) | `/users/fairshare123/repos?sort=updated&per_page=10` |
| `#/projects/:name` | One repo: description, language, stars, forks, dates, open issues, topics, links, and the **last 3 commits**, with a button to show the last 5 | `/repos/fairshare123/{name}`, `/repos/fairshare123/{name}/commits?per_page=5` |
| `#/about` | My bio, education and skills, plus my GitHub profile: avatar, bio, followers, following and public repos | `/users/fairshare123` |
| `#/explorer` | **Week 14 Practice Challenge:** search any GitHub username. Spinner while loading, a clear 404 message, repo cards that open on GitHub, and a language filter dropdown (bonus) | `/users/{username}/repos?per_page=10&sort=updated` |
| `#/practice` | Practice Exercises 1–4 for Week 13 (React Router) and Week 14 (API integration). Each Week 14 exercise has the answer, the code and a live demo | JSONPlaceholder `/posts/1` |
| `#/courses`, `#/courses/:id` | **Week 13 Practice Challenge:** a course catalog with 5 courses | – |
| `#/contact` | Controlled contact form. It validates, logs to the console, then goes to a thank-you page with `replace: true` | – |
| anything else | A 404 page. An unknown repo or course name shows a "not found" message | – |

## The `useFetch` hook

`src/hooks/useFetch.js` is used by every page that loads data:

```js
const { data, loading, error } = useFetch(url);
```

- Fetches inside `useEffect` whenever `url` changes. Passing `null` fetches nothing.
- Cancels the request with an `AbortController` in the cleanup, so an old, slow answer never replaces a newer one.
- `fetch` doesn't throw on a 404, so it checks `res.ok` and turns problems into clear messages: not found, no internet, and GitHub's rate limit (60 requests an hour without logging in).
- Remembers answers it already has, so going back to a page doesn't ask GitHub again.

## Why the links have a `#`

GitHub Pages can't send every URL back to `index.html`, so refreshing `/projects/weather-dashboard` would show GitHub's 404 page. `HashRouter` keeps the route after the `#` (`#/projects/weather-dashboard`), so every page can be refreshed or shared.

## Run it on your computer

```sh
npm install
npm start        # development server
npm test         # automatic tests (GitHub answers are faked, so no internet needed)
npm run deploy   # build and publish to GitHub Pages
```

## Also on my personal site

Each class has a task page with every part listed, and the exercises running live:

- Week 13 Friday: https://fairshare123.github.io/Web_program_week2/Week13/Friday.html
- Week 14 Monday: https://fairshare123.github.io/Web_program_week2/Week14/Monday.html
