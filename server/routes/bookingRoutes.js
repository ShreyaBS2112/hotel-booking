const router = require("express").Router();
const Booking = require("../models/Booking");
const Hotel = require("../models/Hotel");
const authMiddleware = require("../middleware/authMiddleware");

// BOOK A ROOM
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { hotelId, roomsToBook, checkIn, checkOut } = req.body;

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) return res.status(404).send("Hotel not found");
    if (hotel.availableRooms < roomsToBook) return res.status(400).send("Not enough rooms available");

    const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * hotel.pricePerNight * roomsToBook;

    hotel.availableRooms -= roomsToBook;
    await hotel.save();

    const booking = await Booking.create({
      user: req.user.id,
      hotel: hotelId,
      roomsBooked: roomsToBook,
      checkIn,
      checkOut,
      totalPrice
    });

    res.json({ message: "Booking successful", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
