const mongoose = require("mongoose");
require("dotenv").config();
const Hotel = require("./models/Hotel");

const cities = [
  "Agra", "Ahmedabad", "Amritsar", "Bengaluru", "Bhopal",
  "Chennai", "Coorg", "Darjeeling", "Delhi", "Goa",
  "Hyderabad", "Jaipur", "Jodhpur", "Kochi", "Kolkata",
  "Leh", "Mumbai", "Mysuru", "Ooty", "Pune",
  "Rishikesh", "Shimla", "Udaipur", "Varanasi", "Vizag"
];

const roomTypes = ["Standard", "Deluxe", "Suite", "Presidential Suite"];
const amenitiesList = [
  ["Free WiFi", "AC", "TV", "Room Service"],
  ["Free WiFi", "AC", "TV", "Swimming Pool", "Gym"],
  ["Free WiFi", "AC", "TV", "Swimming Pool", "Spa", "Restaurant"],
  ["Free WiFi", "AC", "TV", "Private Pool", "Spa", "Restaurant", "Butler Service", "Sea View"]
];

const hotelPrefixes = ["The Grand", "Royal", "Serene", "Majestic", "Golden", "Azure", "Lotus", "Taj", "Heritage", "Palace"];
const hotelSuffixes = ["Inn", "Hotel", "Suites", "Resort", "Retreat", "Stay", "Residences", "Manor", "Villa", "Lodge"];

function randomHotelName() {
  return `${hotelPrefixes[Math.floor(Math.random() * hotelPrefixes.length)]} ${hotelSuffixes[Math.floor(Math.random() * hotelSuffixes.length)]}`;
}

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Database connected. Clearing old data...");
    await Hotel.deleteMany({});

    const hotels = [];
    for (const city of cities) {
      for (let i = 0; i < 10; i++) {
        const roomTypeIndex = i % 4;
        const rt = roomTypes[roomTypeIndex];
        const priceMap = { Standard: 1500, Deluxe: 3000, Suite: 6000, "Presidential Suite": 15000 };
        const basePrice = priceMap[rt];
        hotels.push({
          name: randomHotelName(),
          location: `${city} City Center`,
          city,
          roomType: rt,
          pricePerNight: basePrice + Math.floor(Math.random() * 10) * 100,
          availableRooms: Math.floor(Math.random() * 10) + 5,
          rating: parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
          amenities: amenitiesList[roomTypeIndex]
        });
      }
    }

    await Hotel.insertMany(hotels);
    console.log(`✅ Seeded ${hotels.length} hotels across ${cities.length} cities.`);
    process.exit();
  })
  .catch(err => {
    console.error("❌ Error:", err);
    process.exit(1);
  });
