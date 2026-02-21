const { createBooking, cancelBooking } = require("../controllers/bookingController");
const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

router.post("/", createBooking);

module.exports = router;
router.delete("/:id", cancelBooking);

router.get("/", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});
