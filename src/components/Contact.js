import { useRef, useState } from "react";
import Icon from "./Icon";
import { contactEmail } from "../services/data";
import { sendContactMessage } from "../services/contact";

const initialValues = { name: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.message.length < 10) errors.message = "Tell me a little more (at least 10 characters).";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const submitting = useRef(false);
  const loading = status.type === "sending";

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined }));
    if (status.type !== "sending") setStatus({ type: "idle", message: "" });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    if (form.elements.namedItem("_honey").value) return;
    const cleaned = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
    const nextErrors = validate(cleaned);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      form.elements.namedItem(Object.keys(nextErrors)[0]).focus();
      return;
    }
    submitting.current = true;
    setStatus({ type: "sending", message: "Sending your message…" });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      await sendContactMessage(cleaned, controller.signal);
      setStatus({ type: "success", message: "Message submitted. Thanks for reaching out — I look forward to talking!" });
      setValues(initialValues);
    } catch (error) {
      const message = error.name === "AbortError"
        ? "This is taking longer than expected. I couldn’t confirm delivery. Please email me directly."
        : "I couldn’t send your message. Your draft is still here — please try again or email me directly.";
      setStatus({ type: "error", message });
    } finally {
      clearTimeout(timeout);
      submitting.current = false;
    }
  };

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow section-kicker"><span>03 /</span> YOUR NEXT IDEA STARTS HERE</p>
          <h2 id="contact-title">Have something<br />in <span className="serif-word accent">mind?</span><span className="contact-star" aria-hidden="true">✳</span></h2>
          <p>A new product, an interesting challenge, or just a hello. I’d love to hear what you’re thinking.</p>
          <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail}<Icon size={23} /></a>
          <div className="contact-meta"><a href="tel:+250727787640">+250 727 787 640 <Icon size={14} /></a><span><Icon name="pin" size={15} /> Kigali, Rwanda</span></div>
          <div className="contact-note"><span className="status-dot" /> Good things start with a conversation.</div>
        </div>
        <form className="contact-form" onSubmit={onSubmit} noValidate aria-label="Send Xavier a message" aria-busy={loading}>
          <div className="form-topline"><span>LET’S MAKE IT HAPPEN</span><Icon name="mail" size={19} /></div>
          <fieldset disabled={loading}>
            <div className="field"><label htmlFor="contact-name">Your name <span>*</span></label><input id="contact-name" name="name" type="text" autoComplete="name" placeholder="What should I call you?" value={values.name} onChange={onChange} required minLength={2} maxLength={100} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <p className="field-error" id="name-error">{errors.name}</p>}</div>
            <div className="field"><label htmlFor="contact-email">Email address <span>*</span></label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={onChange} required maxLength={254} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{errors.email && <p className="field-error" id="email-error">{errors.email}</p>}</div>
            <div className="field"><label htmlFor="contact-message">What are you thinking? <span>*</span></label><textarea id="contact-message" name="message" rows={4} placeholder="A little about your idea, project, or question…" value={values.message} onChange={onChange} required minLength={10} maxLength={5000} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />{errors.message && <p className="field-error" id="message-error">{errors.message}</p>}</div>
            <div className="honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="_honey" type="text" tabIndex={-1} autoComplete="off" /></div>
            <button className="button button-primary send-button" type="submit" disabled={loading}>{loading ? "Sending message…" : "Send message"}{loading ? <span className="spinner" aria-hidden="true" /> : <Icon name="arrow-up-right" size={19} />}</button>
          </fieldset>
          <div className={`form-status ${status.type}`} role="status" aria-live="polite" aria-atomic="true">{status.message}{status.type === "error" && <> <a href={`mailto:${contactEmail}`}>Email {contactEmail} <Icon size={13} /></a></>}</div>
          <p className="form-footnote">Your details are only used to reply to your message. Sent securely via <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer">FormSubmit</a>.</p>
        </form>
      </div>
    </section>
  );
}
