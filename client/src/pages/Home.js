import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CITIES = [
  "Agra", "Ahmedabad", "Amritsar", "Bengaluru", "Bhopal",
  "Chennai", "Coorg", "Darjeeling", "Delhi", "Goa",
  "Hyderabad", "Jaipur", "Jodhpur", "Kochi", "Kolkata",
  "Leh", "Mumbai", "Mysuru", "Ooty", "Pune",
  "Rishikesh", "Shimla", "Udaipur", "Varanasi", "Vizag"
];

const FEATURED = [
  { city: "Goa", desc: "Sun, Sand & Sea", emoji: "🌊", tag: "Beachside Bliss" },
  { city: "Udaipur", desc: "City of Lakes", emoji: "🏰", tag: "Royal Heritage" },
  { city: "Shimla", desc: "Queen of Hills", emoji: "🏔️", tag: "Mountain Escape" },
  { city: "Jaipur", desc: "The Pink City", emoji: "🌹", tag: "Cultural Gem" },
];

export default function Home() {
  const [city, setCity] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [citySuggestions, setCitySuggestions] = useState([]);
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  const handleCityChange = (e) => {
    const value = e.target.value;
    setCity(value);
    if (value.trim().length > 0) {
      setCitySuggestions(CITIES.filter(c => c.toLowerCase().includes(value.toLowerCase())));
    } else {
      setCitySuggestions([]);
    }
  };

  const selectCity = (c) => {
    setCity(c);
    setCitySuggestions([]);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/dashboard?city=${city}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-eyebrow">✦ Discover Extraordinary Stays</p>
          <h1 className="hero-title">
            Where Every Stay<br />Becomes a <em>Story</em>
          </h1>
          <p className="hero-sub">Handpicked luxury hotels across India's most coveted destinations</p>
        </div>

        {/* Search Panel */}
        <div className="search-panel">
          <div className="search-panel-header">
            <span className="panel-tab active-tab">🏨 Hotels</span>
          </div>
          <form onSubmit={handleSearch} className="search-form">

            {/* City */}
            <div className="field-group">
              <label>Destination</label>
              <div className="autocomplete-wrapper">
                <span className="field-icon">📍</span>
                <input
                  type="text"
                  placeholder="Where are you going?"
                  required
                  value={city}
                  onChange={handleCityChange}
                  onBlur={() => setTimeout(() => setCitySuggestions([]), 200)}
                />
                {citySuggestions.length > 0 && (
                  <ul className="suggestions-list">
                    {citySuggestions.map((c, i) => (
                      <li key={i} onMouseDown={() => selectCity(c)}>
                        <span className="suggest-icon">📍</span> {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Dates */}
            <div className="field-group">
              <label>Check-In</label>
              <div className="input-icon-wrap">
                <span className="field-icon">📅</span>
                <input
                  type="date"
                  required
                  min={today}
                  value={checkIn}
                  onChange={e => setCheckIn(e.target.value)}
                />
              </div>
            </div>

            <div className="field-group">
              <label>Check-Out</label>
              <div className="input-icon-wrap">
                <span className="field-icon">📅</span>
                <input
                  type="date"
                  required
                  min={checkIn || today}
                  value={checkOut}
                  onChange={e => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            {/* Guests */}
            <div className="field-group">
              <label>Guests</label>
              <div className="input-icon-wrap">
                <span className="field-icon">👤</span>
                <select value={guests} onChange={e => setGuests(e.target.value)}>
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="search-btn">
              <span>Search Hotels</span>
              <span className="btn-arrow">→</span>
            </button>
          </form>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="featured-section">
        <div className="section-header">
          <p className="section-eyebrow">✦ Curated For You</p>
          <h2>Featured Destinations</h2>
        </div>
        <div className="featured-grid">
          {FEATURED.map((f, i) => (
            <div
              key={i}
              className="featured-card"
              style={{ animationDelay: `${i * 0.1}s` }}
              onClick={() => navigate(`/dashboard?city=${f.city}`)}
            >
              <div className="card-tag">{f.tag}</div>
              <div className="card-emoji">{f.emoji}</div>
              <div className="card-info">
                <h3>{f.city}</h3>
                <p>{f.desc}</p>
              </div>
              <div className="card-hover-arrow">→</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="perks-section">
        {[
          { icon: "🔒", title: "Secure Booking", desc: "256-bit encryption on every transaction" },
          { icon: "⭐", title: "Verified Reviews", desc: "Only genuine guests can leave reviews" },
          { icon: "🔄", title: "Free Cancellation", desc: "Flexible policies on most rooms" },
          { icon: "🎁", title: "Loyalty Rewards", desc: "Earn points on every stay" },
        ].map((p, i) => (
          <div key={i} className="perk-item">
            <div className="perk-icon">{p.icon}</div>
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
