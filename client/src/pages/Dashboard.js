import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../services/api";

const ROOM_ICONS = {
  Standard: "🛏️",
  Deluxe: "🛎️",
  Suite: "✨",
  "Presidential Suite": "👑",
};

const LOCAL_HOTELS = [
  {
    _id: "l1",
    name: "The Grand Inn",
    city: "Mumbai",
    roomType: "Suite",
    pricePerNight: 6200,
    availableRooms: 8,
    rating: 4.7,
    amenities: ["Free WiFi", "AC", "TV", "Swimming Pool", "Spa"],
  },
  {
    _id: "l2",
    name: "Royal Retreat",
    city: "Delhi",
    roomType: "Deluxe",
    pricePerNight: 3400,
    availableRooms: 12,
    rating: 4.3,
    amenities: ["Free WiFi", "AC", "TV", "Gym"],
  },
  {
    _id: "l3",
    name: "Serene Villa",
    city: "Goa",
    roomType: "Presidential Suite",
    pricePerNight: 15500,
    availableRooms: 3,
    rating: 4.9,
    amenities: ["Free WiFi", "Private Pool", "Spa", "Sea View"],
  },
];

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          style={{
            color:
              s <= Math.round(rating)
                ? "#D4AF37"
                : "rgba(255,255,255,0.2)",
            fontSize: "0.85rem",
          }}
        >
          ★
        </span>
      ))}

      <span className="rating-num">{rating}</span>
    </div>
  );
}

export default function Dashboard() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();

  const city = searchParams.get("city");
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const guests = searchParams.get("guests");

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  let role = "user";

  if (token) {
    try {
      role = JSON.parse(atob(token.split(".")[1])).role;
    } catch (err) {
      console.log(err);
    }
  }

  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.ceil(
            (new Date(checkOut) - new Date(checkIn)) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 1;

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);

      try {
        let res;

        if (city) {
          res = await API.get("/hotels/search", {
            params: { city },
          });
        } else {
          res = await API.get("/hotels");
        }

        if (res.data && res.data.length > 0) {
          setHotels(res.data);
        } else {
          const filtered = city
            ? LOCAL_HOTELS.filter((h) =>
                h.city.toLowerCase().includes(city.toLowerCase())
              )
            : LOCAL_HOTELS;

          setHotels(filtered);
        }
      } catch (err) {
        console.error(err);

        const filtered = city
          ? LOCAL_HOTELS.filter((h) =>
              h.city.toLowerCase().includes(city.toLowerCase())
            )
          : LOCAL_HOTELS;

        setHotels(filtered);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [city]);

  const handleBook = async (hotelId) => {
    if (role === "admin") {
      alert("Admins cannot reserve rooms.");
      return;
    }

    if (!token) {
      alert("Please login to continue booking");
      navigate("/login");
      return;
    }

    try {
      const tCheckIn =
        checkIn || new Date().toISOString().split("T")[0];

      const tCheckOut =
        checkOut ||
        new Date(Date.now() + 86400000)
          .toISOString()
          .split("T")[0];

      await API.post("/bookings", {
        hotelId,
        roomsToBook: 1,
        checkIn: tCheckIn,
        checkOut: tCheckOut,
      });

      alert("🎉 Room booked successfully!");

      navigate("/payment");
    } catch (error) {
      alert(error.response?.data || "Booking failed");
    }
  };

  return (
    <div className="dashboard-wrapper">
      <div className="results-header">
        <div>
          <p className="results-eyebrow">
            ✦ Available Properties
          </p>

          <h2 className="results-title">
            {city ? `Hotels in ${city}` : "All Properties"}
          </h2>

          {checkIn && checkOut && (
            <p className="results-meta">
              {checkIn} → {checkOut} · {nights} night
              {nights > 1 ? "s" : ""} · {guests || 1} guest
              {guests > 1 ? "s" : ""}
            </p>
          )}
        </div>

        <div className="results-count">
          <span className="count-num">
            {hotels.length}
          </span>

          <span className="count-label">
            properties found
          </span>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="loader-ring"></div>

          <p>Finding the finest rooms for you...</p>
        </div>
      ) : (
        <div className="hotels-list">
          {hotels.map((hotel, idx) => (
            <div
              key={hotel._id}
              className="hotel-card"
              style={{
                animationDelay: `${idx * 0.07}s`,
              }}
            >
              <div
                className={`card-band band-${hotel.roomType
                  ?.replace(/\s/g, "-")
                  .toLowerCase()}`}
              >
                <span className="band-icon">
                  {ROOM_ICONS[hotel.roomType] || "🏨"}
                </span>
              </div>

              <div className="card-body">
                <div className="card-top">
                  <div>
                    <div className="card-room-type">
                      {hotel.roomType}
                    </div>

                    <h3 className="card-name">
                      {hotel.name}
                    </h3>

                    <p className="card-location">
                      📍 {hotel.city}
                    </p>

                    <StarRating rating={hotel.rating} />
                  </div>

                  <div className="card-price-block">
                    <div className="price-amount">
                      ₹
                      {hotel.pricePerNight?.toLocaleString()}
                    </div>

                    <div className="price-per">
                      per night
                    </div>

                    {nights > 1 && (
                      <div className="price-total">
                        ₹
                        {(
                          hotel.pricePerNight * nights
                        ).toLocaleString()}{" "}
                        total
                      </div>
                    )}
                  </div>
                </div>

                <div className="card-amenities">
                  {hotel.amenities?.map((a, i) => (
                    <span
                      key={i}
                      className="amenity-chip"
                    >
                      {a}
                    </span>
                  ))}
                </div>

                <div className="card-footer">
                  <span
                    className={`availability ${
                      hotel.availableRooms <= 3
                        ? "low-avail"
                        : ""
                    }`}
                  >
                    {hotel.availableRooms <= 3
                      ? `⚡ Only ${hotel.availableRooms} left!`
                      : `✓ ${hotel.availableRooms} rooms available`}
                  </span>

                  {role !== "admin" ? (
                    <button
                      onClick={() =>
                        handleBook(hotel._id)
                      }
                      disabled={
                        hotel.availableRooms <= 0
                      }
                      className={`book-btn ${
                        hotel.availableRooms <= 0
                          ? "sold-out"
                          : ""
                      }`}
                    >
                      {hotel.availableRooms > 0
                        ? "Reserve Now"
                        : "Fully Booked"}
                    </button>
                  ) : (
                    <button
                      className="book-btn sold-out"
                      disabled
                    >
                      Admin View Only
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}