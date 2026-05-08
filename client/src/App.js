import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookingDetails from "./pages/BookingDetails";
import Payment from "./pages/Payment";
import ThankYou from "./pages/ThankYou";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

function App() {

  return (
    <Router>

      <div className="app-shell">

        {/* Navbar */}
        <nav className="nav">

          <div className="nav-brand">
            <span className="brand-icon">✦</span>
            LUMIÈRE
          </div>

          <div className="nav-links">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/login">Login</a>
          </div>

        </nav>

        <main className="main-content">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
              path="/booking-details"
              element={<BookingDetails />}
            />

            <Route path="/payment" element={<Payment />} />

            <Route path="/thank-you" element={<ThankYou />} />

            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

          </Routes>

        </main>

      </div>

    </Router>
  );
}

export default App;