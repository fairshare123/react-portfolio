import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./index.css";
import App from "./App";

// GitHub Pages can't send every URL back to index.html, so refreshing
// /projects/3 would show GitHub's 404. HashRouter keeps the route after a #
// (…/react-portfolio/#/projects/3), which always works on GitHub Pages.
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
