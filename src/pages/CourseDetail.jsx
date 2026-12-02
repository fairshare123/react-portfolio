import { Link, useParams } from "react-router-dom";
import { courses } from "../data";

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === Number(id));

  if (!course) {
    return (
      <div className="page narrow center">
        <h1 className="page-title">Course not found</h1>
        <p className="lead">There is no course with id "{id}".</p>
        <Link to="/courses" className="button primary">All courses</Link>
      </div>
    );
  }

  return (
    <div className="page narrow">
      <Link to="/courses" className="back">← All courses</Link>
      <article className="detail">
        <p className="eyebrow">Course {course.id}</p>
        <h1>{course.title}</h1>
        <p className="lead">{course.summary}</p>
        <dl className="facts">
          <div><dt>Instructor</dt><dd>{course.instructor}</dd></div>
          <div><dt>Credits</dt><dd>{course.credits}</dd></div>
        </dl>
      </article>
    </div>
  );
}
