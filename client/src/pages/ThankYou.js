import { useNavigate } from "react-router-dom";

export default function ThankYou() {

  const navigate = useNavigate();

  return (
    <div className="thankyou-wrapper">

      <div className="thankyou-card">

        <div className="success-circle">
          ✓
        </div>

        <p className="results-eyebrow">
          ✦ Reservation Confirmed
        </p>

        <h1 className="thankyou-title">
          Your Stay is <em>Booked</em>
        </h1>

        <p className="thankyou-text">
          Thank you for choosing LUMIÈRE Hotels.
          Your luxury experience awaits you.
          A confirmation email has been sent successfully.
        </p>

        <div className="thankyou-details">

          <div className="detail-box">
            <span>Check-In</span>
            <strong>Tomorrow</strong>
          </div>

          <div className="detail-box">
            <span>Status</span>
            <strong>Confirmed</strong>
          </div>

          <div className="detail-box">
            <span>Support</span>
            <strong>24/7 Available</strong>
          </div>

        </div>

        <div className="thankyou-actions">

          <button
            className="payment-btn"
            onClick={() => navigate("/dashboard")}
          >
            Explore More Hotels
          </button>

        </div>

      </div>

    </div>
  );
}