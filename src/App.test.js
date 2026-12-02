import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

test("home shows stats counted from data.js and the nav marks Home active", () => {
  renderAt("/");
  expect(screen.getByText("Projects", { selector: ".stats span" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Home" })).toHaveClass("active");
});

test("clicking a nav link changes page without a reload", () => {
  renderAt("/");
  fireEvent.click(screen.getByRole("link", { name: "About" }));
  expect(screen.getByRole("heading", { name: "About me" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "About" })).toHaveClass("active");
});

test("projects filter by technology", () => {
  renderAt("/projects");
  fireEvent.click(screen.getByRole("button", { name: "Node.js" }));
  expect(screen.getByText("Showing 1 of 9")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "FairShare" })).toBeInTheDocument();
});

test("/projects/:id shows one project, Back returns to the list", () => {
  renderAt("/projects");
  fireEvent.click(screen.getByRole("heading", { name: "Weather Dashboard" }));
  expect(screen.getByRole("heading", { level: 1, name: "Weather Dashboard" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Live site ↗" })).toHaveAttribute("href", "https://fairshare123.github.io/weather-dashboard/");
  fireEvent.click(screen.getByRole("button", { name: "← Back" }));
  expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
});

test("contact validates, logs to the console and goes to the thank-you page", () => {
  const log = jest.spyOn(console, "log").mockImplementation(() => {});
  renderAt("/contact");
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
  expect(screen.getByText("Please enter your name.")).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Minji" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "minji@gachon.ac.kr" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Nice site!" } });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));

  expect(log).toHaveBeenCalledWith("Contact form submitted:", { name: "Minji", email: "minji@gachon.ac.kr", message: "Nice site!" });
  expect(screen.getByRole("heading", { name: "Thank you, Minji!" })).toBeInTheDocument();
  log.mockRestore();
});

test("course catalog lists 5 courses with detail pages", () => {
  renderAt("/courses");
  const list = document.querySelector(".course-list");
  expect(within(list).getAllByRole("link")).toHaveLength(5);
  fireEvent.click(screen.getByText("Database Systems"));
  expect(screen.getByRole("heading", { name: "Database Systems" })).toBeInTheDocument();
  expect(screen.getByText("Dr. Kim")).toBeInTheDocument();
});

test("exercise 2 reads two URL params in a nested route", () => {
  renderAt("/practice/products/42/reviews/7");
  expect(screen.getByText("Review 7 for Product 42")).toBeInTheDocument();
});

test("unknown URLs and ids show not-found pages", () => {
  renderAt("/nope");
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});

test("unknown project id shows a friendly message", () => {
  renderAt("/projects/99");
  expect(screen.getByRole("heading", { name: "Project not found" })).toBeInTheDocument();
});
