import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <div className="page narrow center">
      <p className="big-number">404</p>
      <h1 className="page-title">Page not found</h1>
      <p className="lead">There is no page at <code>{pathname}</code>.</p>
      <Link to="/" className="button primary">Go back home</Link>
    </div>
  );
}
