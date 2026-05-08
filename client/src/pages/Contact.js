import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all required fields.");
      return;
    }
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-wrapper">
      <div className="contact-left">
        <p className="section-eyebrow">✦ Get In Touch</p>
        <h1 className="contact-title">We'd love to<br /><em>hear from you</em></h1>
        <p className="contact-intro">Whether it's a booking query, a special request, or feedback — our hospitality team responds within 2 hours.</p>

        <div className="contact-info-list">
          {[
            { icon: "📧", label: "Email", value: "concierge@lumiere.com" },
            { icon: "📞", label: "Phone", value: "+91 98765 43210" },
            { icon: "🕐", label: "Hours", value: "24 / 7, Always Available" },
          ].map((item, i) => (
            <div key={i} className="contact-info-item">
              <span className="info-icon">{item.icon}</span>
              <div>
                <div className="info-label">{item.label}</div>
                <div className="info-value">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="contact-right">
        {sent ? (
          <div className="success-state">
            <div className="success-icon">✉️</div>
            <h3>Message Received</h3>
            <p>Thank you, our team will reach out within 2 hours.</p>
            <button className="book-btn" onClick={() => setSent(false)}>Send Another</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <h2 className="form-heading">Send a Message</h2>

            <div className="form-row">
              <div className="field-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label>Email *</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="field-group">
              <label>Subject</label>
              <input
                type="text"
                placeholder="What's this about?"
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label>Message *</label>
              <textarea
                rows="5"
                placeholder="Tell us how we can help..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="book-btn" style={{ width: "100%" }}>
              Send Message →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
