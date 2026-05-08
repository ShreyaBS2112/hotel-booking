export default function About() {
  const stats = [
    { value: "500+", label: "Properties" },
    { value: "25", label: "Cities" },
    { value: "50K+", label: "Happy Guests" },
    { value: "4.8★", label: "Avg Rating" },
  ];

  const values = [
    { icon: "🌿", title: "Sustainability", desc: "We partner only with eco-conscious hotels that respect and protect our planet's natural heritage." },
    { icon: "💎", title: "Curation Over Quantity", desc: "Every property on LUMIÈRE is personally verified. We'd rather have fewer, finer options than a cluttered catalog." },
    { icon: "🤝", title: "Human First", desc: "Our hospitality experts are available 24/7 — real people who understand travel, not automated chatbots." },
  ];

  return (
    <div className="about-wrapper">
      <div className="about-hero">
        <p className="section-eyebrow">✦ Our Story</p>
        <h1 className="about-title">Redefining <em>Hospitality</em><br />Across India</h1>
        <p className="about-intro">
          LUMIÈRE was born from a single belief: that where you sleep shapes how you experience a place. 
          We exist to connect discerning travellers with spaces that don't just accommodate — they inspire.
        </p>
      </div>

      <div className="stats-bar">
        {stats.map((s, i) => (
          <div key={i} className="stat-item">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="values-grid">
        {values.map((v, i) => (
          <div key={i} className="value-card">
            <div className="value-icon">{v.icon}</div>
            <h3>{v.title}</h3>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>

      <div className="about-quote-block">
        <div className="quote-mark">"</div>
        <blockquote>The finest journey begins long before you arrive — it begins the moment you choose where you'll stay.</blockquote>
        <cite>— Founder, LUMIÈRE Hotels</cite>
      </div>
    </div>
  );
}
