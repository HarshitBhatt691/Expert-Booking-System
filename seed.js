const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Expert = require("./models/Expert");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const seedExperts = async () => {
  await Expert.deleteMany();

  await Expert.insertMany([
    {
      name: "John Doe",
      category: "Technology",
      experience: 5,
      rating: 4.5,
      availableSlots: [
        {
          date: "2026-02-21",
          slots: ["10:00 AM", "11:00 AM", "12:00 PM"]
        }
      ]
    },
    {
      name: "Sarah Smith",
      category: "Business",
      experience: 8,
      rating: 4.8,
      availableSlots: [
        {
          date: "2026-02-22",
          slots: ["2:00 PM", "3:00 PM"]
        }
      ]
    },
    {
      name: "William gladvin",
      category: "Finance",
      experience: 9,
      rating: 6.8,
      availableSlots: [
        {
          date: "2026-02-22",
          slots: ["6:00 PM", "7:00 PM"]
        }
      ]
    }
  ]);

  console.log("Experts seeded");
  process.exit();
};

seedExperts();
