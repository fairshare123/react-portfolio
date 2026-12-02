import { useState } from "react";
import { useNavigate } from "react-router-dom";

const EMPTY = { name: "", email: "", message: "" };

// Controlled form from Week 13 Monday. On success it logs to the console,
// then goes to /contact/thanks with replace: true (Practice Exercise 3).
export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!form.email.trim()) errs.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email address.";
    if (!form.message.trim()) errs.message = "Please write a message.";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    console.log("Contact form submitted:", form);
    navigate("/contact/thanks", { replace: true, state: { name: form.name.trim() } });
  }

  const fields = [
    { name: "name", label: "Name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
  ];

  return (
    <div className="page narrow">
      <h1 className="page-title">Contact</h1>
      <p className="lead">Send me a message. (For this assignment it's logged to the browser console. Press F12 to see it.)</p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {fields.map((f) => (
          <div className="field" key={f.name}>
            <label htmlFor={f.name}>{f.label}</label>
            <input id={f.name} name={f.name} type={f.type} autoComplete={f.autoComplete} value={form[f.name]}
              onChange={handleChange} aria-invalid={!!errors[f.name]} aria-describedby={`${f.name}-error`} />
            <p className="error" id={`${f.name}-error`}>{errors[f.name]}</p>
          </div>
        ))}
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange}
            aria-invalid={!!errors.message} aria-describedby="message-error" />
          <p className="error" id="message-error">{errors.message}</p>
        </div>
        <button type="submit" className="button primary">Send message</button>
      </form>
    </div>
  );
}
