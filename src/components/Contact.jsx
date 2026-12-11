import { useState } from "react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setFormStatus("Please complete every field.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus("Please enter a valid email address.");
      return;
    }
    setFormStatus("Email service not configured yet. Add a real recipient and backend or mail service before this form can send.");
  }

  return (
    <section className="contact section" id="contact">
      <div className="contact-heading reveal">
        <p className="eyebrow">06 · Contact</p>
        <h2>Let&apos;s create something <em>meaningful.</em></h2>
        <p>Have an idea, a project, or an opportunity? I&apos;d love to hear from you.</p>
      </div>
      <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
        <label>Name<input name="name" type="text" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Subject<input name="subject" type="text" required /></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button type="submit">Send message <span>→</span></button>
        <p className="form-status" role="status">{formStatus}</p>
      </form>
    </section>
  );
}
