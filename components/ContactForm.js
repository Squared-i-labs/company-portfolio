"use client";
import { useEffect, useState } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    const b = new URLSearchParams(window.location.search).get("brief");
    if (b) setMessage(b.slice(0, 600));
  }, []);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    // Mock submission. Replace with a real endpoint / server action.
    await new Promise((r) => setTimeout(r, 900));
    setBusy(false);
    setSent(true);
  }

  if (sent)
    return (
      <div className="card form-done">
        <div className="check-circle">✓</div>
        <h3>Message received</h3>
        <p className="muted">Thanks for reaching out. A member of our team will reply within one business day.</p>
      </div>
    );

  return (
    <form className="card form" onSubmit={onSubmit}>
      <div className="field-row">
        <label>Full name<input required name="name" placeholder="Jane Cooper" /></label>
        <label>Work email<input required type="email" name="email" placeholder="jane@company.com" /></label>
      </div>
      <div className="field-row">
        <label>Company<input name="company" placeholder="Acme Inc." /></label>
        <label>Budget
          <select name="budget" defaultValue="">
            <option value="" disabled>Select a range</option>
            <option>Under $25k</option><option>$25k – $100k</option><option>$100k – $500k</option><option>$500k+</option>
          </select>
        </label>
      </div>
      <label>I&apos;m interested in
        <select name="topic" defaultValue="Product Engineering">
          <option>Product Engineering</option><option>AI &amp; Data Systems</option><option>Cloud &amp; DevOps</option>
          <option>Security &amp; Compliance</option><option>Experience Design</option><option>Legacy Modernization</option>
        </select>
      </label>
      <label>Tell us about your project
        <textarea required name="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Goals, timeline, anything that helps us prepare…" />
      </label>
      <button className="btn btn-primary" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
    </form>
  );
}
