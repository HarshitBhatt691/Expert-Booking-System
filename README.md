Expert Booking Backend

This project is a backend system for an Expert Session Booking platform.

It allows users to browse experts, book time slots with them, and manage their bookings.

What the Project Does

Stores expert information (name, category, available slots, etc.)

Allows users to book sessions with experts

Prevents double booking of the same expert at the same time

Allows users to view their bookings using their email

Allows updating the status of a booking (e.g., confirmed or cancelled)

How It Works

The system is built using Node.js and Express to handle API requests.

When a user:

Requests expert data → The server fetches it from MongoDB and returns it.

Creates a booking → The server checks if the time slot is already booked.

If the slot is free → It saves the booking in the database.

If the slot is already taken → It rejects the booking.

Requests their bookings → The server filters bookings using their email.

MongoDB is used to store:

Experts

Bookings

A database-level unique constraint ensures that the same expert cannot be booked twice for the same date and time slot.

Bookings:

A database-level unique constraint ensures that the same expert cannot be booked twice for the same date and time slot.
