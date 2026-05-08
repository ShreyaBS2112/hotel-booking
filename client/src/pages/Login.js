import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const res = await API.post(
        "/auth/login",
        formData
      );

      /* SAVE TOKEN */
      localStorage.setItem(
        "token",
        res.data.token
      );

      /* SAVE USER */
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("✨ Login Successful");

      /* ROLE CHECK */
      if (res.data.user.role === "admin") {

        navigate("/admin");

      } else {

        navigate("/dashboard");
      }

    } catch (error) {

      alert(
        error.response?.data || "Login failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-top">

          <p className="auth-eyebrow">
            ✦ Lumière Hotels
          </p>

          <h1 className="auth-title">
            Welcome <em>Back</em>
          </h1>

          <p className="auth-subtitle">
            Sign in to continue your luxury stay experience.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="auth-form"
        >

          <div className="auth-field">

            <label>Email Address</label>

            <div className="input-icon-wrap">

              <span className="field-icon">
                ✉
              </span>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          <div className="auth-field">

            <label>Password</label>

            <div className="input-icon-wrap">

              <span className="field-icon">
                🔒
              </span>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          <button
            type="submit"
            className="auth-btn"
          >
            {loading
              ? "Signing In..."
              : "Login"}
          </button>

        </form>

        <div className="auth-footer">

          <p>
            Don’t have an account?{" "}

            <Link to="/register">
              Create Account
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;