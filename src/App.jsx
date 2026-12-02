import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import ContactThanks from "./pages/ContactThanks";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Practice from "./pages/Practice";
import ReviewDetail from "./pages/ReviewDetail";
import NotFound from "./pages/NotFound";
import "./App.css";

// All routes in one place. Every page renders inside <Layout> (nav + footer).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact/thanks" element={<ContactThanks />} />

        {/* Practice Challenge: course catalog */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />

        {/* Practice Exercises 1–4 (Exercise 2 is a nested route with two params) */}
        <Route path="/practice" element={<Practice />}>
          <Route path="products/:productId/reviews/:reviewId" element={<ReviewDetail />} />
        </Route>

        {/* 404 catch-all */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
