import { Link } from "react-router-dom";
import { courses } from "../data";

export default function Courses() {
  return (
    <div className="page">
      <p className="eyebrow">Practice Challenge · Video Lecture</p>
      <h1 className="page-title">Course Catalog</h1>
      <p className="lead">Sample course data for the challenge. Pick a course to open its detail page.</p>
      <ul className="course-list">
        {courses.map((course) => (
          <li key={course.id}>
            <Link to={`/courses/${course.id}`} className="course-row">
              <span className="course-title">{course.title}</span>
              <span className="course-instructor">{course.instructor}</span>
              <span className="course-go" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
