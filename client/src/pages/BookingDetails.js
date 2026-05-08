import { useLocation, useNavigate } from "react-router-dom";

export default function BookingDetails() {

  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state || {};

  const {
    hotelName = "LUMIÈRE Grand Palace",
    city = "Paris",
    roomType = "Luxury Suite",
    guests = 2,
    checkIn = "2026-05-08",
    checkOut = "2026-05-10",
    price = 5999,
    nights = 2,
  } = booking;

  const total = price * nights;

  return (
    <div className="booking-wrapper">

      {/* Left Section */}
      <div className="booking-left">

        <p className="results-eyebrow">
          ✦ Reservation Summary
        </p>

        <h1 className="booking-title">
          Your Luxury <em>Stay</em>
        </h1>

        <p className="booking-sub">
          Review your reservation details before
          proceeding to secure payment.
        </p>

        <div className="booking-image-card">

          <div className="booking-overlay">

            <span className="booking-room-type">
              {roomType}
            </span>

            <h2>
              {hotelName}
            </h2>

            <p>
              📍 {city}
            </p>

          </div>

        </div>

      </div>

      {/* Right Section */}
      <div className="booking-right">

        <div className="booking-card">

          <h2 className="form-heading">
            Booking Details
          </h2>

          <div className="booking-grid">

            <div className="booking-item">
              <span>Check In</span>
              <strong>{checkIn}</strong>
            </div>

            <div className="booking-item">
              <span>Check Out</span>
              <strong>{checkOut}</strong>
            </div>

            <div className="booking-item">
              <span>Guests</span>
              <strong>{guests} Guests</strong>
            </div>

            <div className="booking-item">
              <span>Nights</span>
              <strong>{nights} Nights</strong>
            </div>

          </div>

          <div className="booking-price-box">

            <div className="price-row">
              <span>Room Price</span>
              <strong>₹{price.toLocaleString()}</strong>
            </div>

            <div className="price-row">
              <span>Duration</span>
              <strong>{nights} Nights</strong>
            </div>

            <div className="price-row total-row">
              <span>Total Amount</span>
              <strong>
                ₹{total.toLocaleString()}
              </strong>
            </div>

          </div>

          <button
            className="payment-btn"
            onClick={() =>
              navigate("/payment", {
                state: {
                  hotelName,
                  city,
                  checkIn,
                  checkOut,
                  guests,
                  total,
                },
              })
            }
          >
            Proceed to Payment
          </button>

        </div>

      </div>

    </div>
  );
}