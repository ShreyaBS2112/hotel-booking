const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema({
  name: String,
  location: String,
  city: String,
  roomType: { type: String, enum: ["Standard", "Deluxe", "Suite", "Presidential Suite"] },
  pricePerNight: Number,
  availableRooms: Number,
  rating: Number,
  amenities: [String]
});

module.exports = mongoose.model("Hotel", hotelSchema);
