// const express = require("express");
// const router = express.Router();

// const {
//   createBooking,
//   getMyBookings,
//   getAllBookings,
//   cancelBooking,
// } = require("../controllers/bookingController");

// const { protect, adminOnly } = require("../middleware/authMiddleware");

// // Create booking
// router.post("/:id/book", protect, createBooking);

// // My bookings
// router.get("/me", protect, getMyBookings);

// // All bookings (admin)
// router.get("/", protect, adminOnly, getAllBookings);

// // Cancel booking
// router.post("/:id/cancel", protect, cancelBooking);

// module.exports = router;

// backend/src/routes/bookingRoutes.js
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
} = require("../controllers/bookingController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// My bookings
router.get("/me", protect, getMyBookings);

// All bookings (admin)
router.get("/", protect, adminOnly, getAllBookings);

// Cancel my booking
router.post("/:id/cancel", protect, cancelBooking);

// Kept so older frontend calls to POST /api/bookings/:id/book still work.
// The spec route is POST /api/events/:id/book (defined in eventRoutes.js).
router.post("/:id/book", protect, createBooking);

module.exports = router;