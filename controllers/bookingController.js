const Booking = require("../models/Booking");
const Expert = require("../models/Expert");

exports.createBooking = async (req, res) => {
  try {
    const { expertId, name, email, phone, date, timeSlot, notes } = req.body;

    if (!expertId || !name || !email || !phone || !date || !timeSlot) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const expert = await Expert.findById(expertId);
    if (!expert) {
      return res.status(404).json({ message: "Expert not found" });
    }

    const booking = await Booking.create({
      expert: expertId,
      name,
      email,
      phone,
      date,
      timeSlot,
      notes

    });
    // Remove booked slot from expert (correct version)

    expert.availableSlots = expert.availableSlots.map(slotObj => {
      if (slotObj.date === date) {
        return {
          ...slotObj._doc,
          slots: slotObj.slots.filter(slot => slot !== timeSlot)
        };
      }
      return slotObj;
    });

    await expert.save();



    res.status(201).json(booking);

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Slot already booked" });
    }

    res.status(500).json({ message: error.message });
  }
};

//slot cancelling system
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const expert = await Expert.findById(booking.expert);

    //  Add slot back to expert
    const existingDate = expert.availableSlots.find(
      slotObj => slotObj.date === booking.date
    );

    if (existingDate) {
      existingDate.slots.push(booking.timeSlot);
    } else {
      expert.availableSlots.push({
        date: booking.date,
        slots: [booking.timeSlot]
      });
    }

    await expert.save();

    // Delete booking
    await Booking.findByIdAndDelete(req.params.id);

    res.json({ message: "Booking cancelled successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
