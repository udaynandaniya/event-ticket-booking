
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
} = require("../controllers/bookingController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/me", protect, getMyBookings);

router.get("/", protect, adminOnly, getAllBookings);

router.post("/:id/cancel", protect, cancelBooking);

router.post("/:id/book", protect, createBooking);

module.exports = router;