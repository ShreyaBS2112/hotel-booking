import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Payment() {

  const navigate = useNavigate();
  const location = useLocation();

  const booking = location.state || {};

  const [formData, setFormData] = useState({
    cardNumber: "",
    cardHolder: "",
    expiry: "",
    cvv: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePayment = () => {

    if (
      !formData.cardNumber ||
      !formData.cardHolder ||
      !formData.expiry ||
      !formData.cvv
    ) {
      alert("Please fill all payment details");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      navigate("/thank-you");
    }, 2000);
  };

  return (
    <div className="payment-wrapper">

      {/* Left Section */}
      <div className="payment-info">

        <p className="results-eyebrow">
          ✦ Secure Checkout
        </p>

        <h1 className="payment-title">
          Complete Your <em>Reservation</em>
        </h1>

        <p className="payment-sub">
          Your luxury stay is almost confirmed.
          Enter your payment details securely.
        </p>

        <div className="payment-summary">

          <div className="summary-card">

            <div className="summary-top">
              <div>
                <h3>
                  {booking.hotelName || "Lumière Luxury Hotel"}
                </h3>

                <p>
                  {booking.city || "Premium Destination"}
                </p>
              </div>

              <span className="summary-price">
                ₹{booking.total || "5,999"}
              </span>
            </div>

            <div className="summary-details">

              <div>
                <span>Check In</span>
                <strong>{booking.checkIn || "2026-05-08"}</strong>
              </div>

              <div>
                <span>Check Out</span>
                <strong>{booking.checkOut || "2026-05-10"}</strong>
              </div>

              <div>
                <span>Guests</span>
                <strong>{booking.guests || "2 Adults"}</strong>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Right Section */}
      <div className="contact-right payment-card">

        <div className="contact-form">

          <h2 className="form-heading">
            Payment Details
          </h2>

          <div className="field-group">
            <label>Card Number</label>

            <div className="input-icon-wrap">
              <span className="field-icon">💳</span>

              <input
                type="text"
                name="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={formData.cardNumber}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field-group">
            <label>Card Holder</label>

            <div className="input-icon-wrap">
              <span className="field-icon">👤</span>

              <input
                type="text"
                name="cardHolder"
                placeholder="John Doe"
                value={formData.cardHolder}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">

            <div className="field-group">
              <label>Expiry</label>

              <div className="input-icon-wrap">
                <span className="field-icon">📅</span>

                <input
                  type="text"
                  name="expiry"
                  placeholder="MM/YY"
                  value={formData.expiry}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field-group">
              <label>CVV</label>

              <div className="input-icon-wrap">
                <span className="field-icon">🔒</span>

                <input
                  type="password"
                  name="cvv"
                  placeholder="123"
                  value={formData.cvv}
                  onChange={handleChange}
                />
              </div>
            </div>

          </div>

          <button
            className="payment-btn"
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? "Processing Payment..." : "Complete Payment"}
          </button>

          <p className="secure-note">
            🔐 Your payment information is encrypted and secure.
          </p>

        </div>

      </div>

    </div>
  );
}