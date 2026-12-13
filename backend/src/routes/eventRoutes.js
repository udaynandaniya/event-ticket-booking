// const express = require("express");
// const router = express.Router();

// const {
//   createEvent,
//   getEvents,
//   getEventById,
//   updateEvent,
//   deleteEvent,
// } = require("../controllers/eventController");

// const { protect, adminOnly } = require("../middleware/authMiddleware");

// // Public routes
// router.get("/", getEvents);
// router.get("/:id", getEventById);

// // Admin routes
// router.post("/", protect, adminOnly, createEvent);
// router.put("/:id", protect, adminOnly, updateEvent);
// router.delete("/:id", protect, adminOnly, deleteEvent);

// module.exports = router;

// backend/src/routes/eventRoutes.js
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

// Public routes  (note: "/search" must stay ABOVE "/:id")
router.get("/", getEvents);
router.get("/search", searchEvents);
router.get("/:id", getEventById);

// Logged-in users
router.post("/:id/book", protect, createBooking);

// Admin routes
router.post("/", protect, adminOnly, createEvent);
router.put("/:id", protect, adminOnly, updateEvent);
router.delete("/:id", protect, adminOnly, deleteEvent);
router.post("/:id/add-seats", protect, adminOnly, addSeats);
router.get("/:id/bookings", protect, adminOnly, getEventBookings);

module.exports = router;