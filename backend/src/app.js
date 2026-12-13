// const authRoutes = require("./routes/authRoutes");

// const express = require("express");
// const cors = require("cors");

// const app = express();

// const eventRoutes = require("./routes/eventRoutes");
// const bookingRoutes = require("./routes/bookingRoutes");

// // Middleware
// app.use(cors({
//     origin: "http://localhost:5173",
//     credentials: true
// }));

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Test API
// app.get("/", (req, res) => {
//     res.status(200).json({
//         success: true,
//         message: "Event Ticket Booking API is running"
//     });
// });


// app.use("/api/auth", authRoutes);
// app.use("/api/events", eventRoutes);
// app.use("/api/bookings", bookingRoutes);
// app.use("/api/bookings", bookingRoutes);

// module.exports = app;






// backend/src/app.js
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Event Ticket Booking API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

// Unknown API route -> JSON instead of an HTML error page
app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "API route not found" });
});

// Catches things like malformed JSON in a request body
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON in request body" });
  }

  console.error("Unhandled error:", err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

module.exports = app;