import { Link, useLocation } from "react-router-dom";

export default function ContactThanks() {
  const { state } = useLocation();
  return (
    <div className="page narrow center">
      <p className="big-emoji" aria-hidden="true">✉️</p>
      <h1 className="page-title">Thank you{state?.name ? `, ${state.name}` : ""}!</h1>
      <p className="lead">Your message was logged to the console. Pressing Back won't return to the filled form.</p>
      <Link to="/" className="button primary">Back to home</Link>
    </div>
  );
}
