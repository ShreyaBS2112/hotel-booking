# 🏨 LUMIÈRE Hotel Booking

A luxury hotel booking web application built with React + Node.js + MongoDB.

---

## Project Structure

```
hotel-booking/
├── server/
│   ├── models/         (User, Hotel, Booking)
│   ├── routes/         (authRoutes, hotelRoutes, bookingRoutes)
│   ├── controllers/    (authController)
│   ├── middleware/     (authMiddleware)
│   ├── server.js
│   ├── seed.js
│   └── .env
└── client/
    └── src/
        ├── components/ (Navbar)
        ├── pages/      (Home, Dashboard, About, Contact)
        ├── services/   (api.js)
        ├── App.js
        └── App.css
```

---

## Setup & Run

### 1. Backend

```bash
cd server
npm install
# Make sure MongoDB is running locally
npm run seed       # Seeds 250 hotels (10 per city × 25 cities)
npm run dev        # Starts on port 5000
```

### 2. Frontend

```bash
cd client
npm install
npm start          # Starts on port 3000
```

---

## Features

- 🏙️ **25 Indian cities** with 10 hotels each
- 🛏️ **4 room types**: Standard, Deluxe, Suite, Presidential Suite
- 🔍 **Live autocomplete** city search
- 📅 **Date-based pricing** (calculates total for stay duration)
- 🔐 **JWT Authentication** for bookings
- 💎 **Luxury dark gold UI** — Cormorant Garamond + DM Sans

---

## Design

- **Theme**: Dark Luxury / Editorial Gold
- **Primary font**: Cormorant Garamond (display)
- **Body font**: DM Sans
- **Color palette**: Midnight black + Gold (#D4AF37) accents
- **Glassmorphism-free** — intentionally solid, editorial aesthetic
