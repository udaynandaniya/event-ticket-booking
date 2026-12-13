const express = require("express");
const router = express.Router();

const {
  createEvent,
  getEvents,
  searchEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  addSeats,
  getEventBookings,
} = require("../controllers/eventController");

const { createBooking } = require("../controllers/bookingController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", getEvents);
router.get("/search", searchEvents);
router.get("/:id", getEventById);

router.post("/:id/book", protect, createBooking);

router.post("/", protect, adminOnly, createEvent);
router.put("/:id", protect, adminOnly, updateEvent);
router.delete("/:id", protect, adminOnly, deleteEvent);
router.post("/:id/add-seats", protect, adminOnly, addSeats);
router.get("/:id/bookings", protect, adminOnly, getEventBookings);

module.exports = router;