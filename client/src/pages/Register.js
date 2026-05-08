import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await API.post("/auth/register", form);

      alert("Registration successful");

      navigate("/login");

    } catch (err) {

      alert(err.response?.data || "Registration failed");

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">

      {/* Left Luxury Section */}
      <div className="auth-left">

        <p className="hero-eyebrow">
          ✦ Join LUMIÈRE Hotels
        </p>

        <h1 className="auth-title">
          Begin Your <em>Luxury Journey</em>
        </h1>

        <p className="auth-sub">
          Create your exclusive account and unlock
          premium hotel experiences, elite suites,
          and unforgettable stays worldwide.
        </p>

        <div className="auth-features">

          <div className="auth-feature">
            <span>✨</span>
            <p>Exclusive member-only luxury deals</p>
          </div>

          <div className="auth-feature">
            <span>🏨</span>
            <p>Access premium hotel collections</p>
          </div>

          <div className="auth-feature">
            <span>🔒</span>
            <p>Fast and secure reservations</p>
          </div>

        </div>

      </div>

      {/* Right Form Section */}
      <div className="auth-right">

        <form
          onSubmit={handleSubmit}
          className="auth-form"
        >

          <h2 className="form-heading">
            Create Account
          </h2>

          <div className="field-group">

            <label>Full Name</label>

            <div className="input-icon-wrap">

              <span className="field-icon">
                👤
              </span>

              <input
                type="text"
                placeholder="Enter your full name"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value
                  })
                }
              />

            </div>

          </div>

          <div className="field-group">

            <label>Email Address</label>

            <div className="input-icon-wrap">

              <span className="field-icon">
                ✉️
              </span>

              <input
                type="email"
                placeholder="Enter your email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value
                  })
                }
              />

            </div>

          </div>

          <div className="field-group">

            <label>Password</label>

            <div className="input-icon-wrap">

              <span className="field-icon">
                🔒
              </span>

              <input
                type="password"
                placeholder="Create a secure password"
                required
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value
                  })
                }
              />

            </div>

          </div>

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
}