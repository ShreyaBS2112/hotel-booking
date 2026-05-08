const router = require("express").Router();
const Hotel = require("../models/Hotel");

// GET UNIQUE CITIES (For Autocomplete)
router.get("/cities", async (req, res) => {
  try {
    const cities = await Hotel.distinct("city");
    cities.sort();
    res.json(cities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SEARCH HOTELS
router.get("/search", async (req, res) => {
  try {
    const { city, roomType } = req.query;
    const query = {};
    if (city) query.city = city;
    if (roomType) query.roomType = roomType;
    const hotels = await Hotel.find(query);
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL HOTELS
router.get("/", async (req, res) => {
  const hotels = await Hotel.find();
  res.json(hotels);
});

// CREATE HOTEL (Admin)
router.post("/", async (req, res) => {
  const hotel = await Hotel.create(req.body);
  res.json(hotel);
});

module.exports = router;
