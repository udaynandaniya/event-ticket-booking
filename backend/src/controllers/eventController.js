
// const prisma = require("../config/prisma");

// // CREATE EVENT (ADMIN)
// const createEvent = async (req, res) => {
//   try {
//     const {
//       eventCode,
//       name,
//       venue,
//       category,
//       dateTime,
//       endTime,
//       ticketPrice,
//       seatsAvailable,
//     } = req.body;

//     if (
//       !eventCode ||
//       !name ||
//       !venue ||
//       !category ||
//       !dateTime ||
//       !endTime ||
//       ticketPrice === undefined ||
//       seatsAvailable === undefined
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All event fields are required",
//       });
//     }

//     const validCategories = [
//       "CONCERT",
//       "CONFERENCE",
//       "SPORTS",
//       "THEATRE",
//       "WORKSHOP",
//       "OTHER",
//     ];

//     if (!validCategories.includes(category)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid event category",
//       });
//     }

//     const startDate = new Date(dateTime);
//     const finishDate = new Date(endTime);
//     const price = Number(ticketPrice);
//     const seats = Number(seatsAvailable);

//     if (
//       isNaN(startDate.getTime()) ||
//       isNaN(finishDate.getTime()) ||
//       finishDate <= startDate ||
//       !Number.isFinite(price) ||
//       price < 0 ||
//       !Number.isInteger(seats) ||
//       seats <= 0
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid event details",
//       });
//     }

//     const event = await prisma.event.create({
//       data: {
//         eventCode: eventCode.trim(),
//         name: name.trim(),
//         venue: venue.trim(),
//         category,
//         dateTime: startDate,
//         endTime: finishDate,
//         ticketPrice: price,
//         seatsAvailable: seats,
//       },
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Event created successfully",
//       event,
//     });
//   } catch (error) {
//     if (error.code === "P2002") {
//       return res.status(409).json({
//         success: false,
//         message: "Event code already exists",
//       });
//     }

//     console.error("Create event error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// // GET ALL EVENTS (PUBLIC)
// const getEvents = async (req, res) => {
//   try {
//     const events = await prisma.event.findMany({
//       orderBy: {
//         dateTime: "asc",
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       count: events.length,
//       events,
//     });
//   } catch (error) {
//     console.error("Get events error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// // GET SINGLE EVENT (PUBLIC)
// const getEventById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const event = await prisma.event.findUnique({
//       where: { id },
//     });

//     if (!event) {
//       return res.status(404).json({
//         success: false,
//         message: "Event not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       event,
//     });
//   } catch (error) {
//     console.error("Get event error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// // UPDATE EVENT (ADMIN)
// const updateEvent = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const {
//       eventCode,
//       name,
//       venue,
//       category,
//       dateTime,
//       endTime,
//       ticketPrice,
//       seatsAvailable,
//     } = req.body;

//     const existingEvent = await prisma.event.findUnique({
//       where: { id },
//     });

//     if (!existingEvent) {
//       return res.status(404).json({
//         success: false,
//         message: "Event not found",
//       });
//     }

//     const validCategories = [
//       "CONCERT",
//       "CONFERENCE",
//       "SPORTS",
//       "THEATRE",
//       "WORKSHOP",
//       "OTHER",
//     ];

//     if (category !== undefined && !validCategories.includes(category)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid event category",
//       });
//     }

//     if (ticketPrice !== undefined &&
//       (!Number.isFinite(Number(ticketPrice)) || Number(ticketPrice) < 0)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid ticket price",
//       });
//     }

//     if (seatsAvailable !== undefined &&
//       (!Number.isInteger(Number(seatsAvailable)) || Number(seatsAvailable) < 0)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid available seats",
//       });
//     }

//     const startDate = dateTime !== undefined
//       ? new Date(dateTime)
//       : existingEvent.dateTime;

//     const finishDate = endTime !== undefined
//       ? new Date(endTime)
//       : existingEvent.endTime;

//     if (
//       isNaN(startDate.getTime()) ||
//       isNaN(finishDate.getTime()) ||
//       finishDate <= startDate
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid event dates",
//       });
//     }

//     const event = await prisma.event.update({
//       where: { id },
//       data: {
//         ...(eventCode !== undefined && { eventCode: eventCode.trim() }),
//         ...(name !== undefined && { name: name.trim() }),
//         ...(venue !== undefined && { venue: venue.trim() }),
//         ...(category !== undefined && { category }),
//         ...(dateTime !== undefined && { dateTime: startDate }),
//         ...(endTime !== undefined && { endTime: finishDate }),
//         ...(ticketPrice !== undefined && { ticketPrice: Number(ticketPrice) }),
//         ...(seatsAvailable !== undefined && {
//           seatsAvailable: Number(seatsAvailable),
//         }),
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Event updated successfully",
//       event,
//     });
//   } catch (error) {
//     if (error.code === "P2002") {
//       return res.status(409).json({
//         success: false,
//         message: "Event code already exists",
//       });
//     }

//     console.error("Update event error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// // DELETE EVENT (ADMIN)
// const deleteEvent = async (req, res) => {
//   try {
//     const { id } = req.params;

//     await prisma.event.delete({
//       where: { id },
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Event deleted successfully",
//     });
//   } catch (error) {
//     if (error.code === "P2025") {
//       return res.status(404).json({
//         success: false,
//         message: "Event not found",
//       });
//     }

//     if (error.code === "P2003") {
//       return res.status(409).json({
//         success: false,
//         message: "Cannot delete event because bookings exist",
//       });
//     }

//     console.error("Delete event error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// // ============================================================
// // 1) PASTE these two functions into controllers/eventController.js
// //    (above module.exports)
// // ============================================================

// // ADD SEATS (ADMIN)  ->  POST /api/events/:id/add-seats   body: { "seats": 50 }
// const addSeats = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const seats = Number(req.body.seats);

//     if (!Number.isInteger(seats) || seats <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Seats must be a whole number of at least 1",
//       });
//     }

//     const event = await prisma.event.update({
//       where: { id },
//       data: { seatsAvailable: { increment: seats } },
//     });

//     return res.status(200).json({
//       success: true,
//       message: `${seats} seats added successfully`,
//       event,
//     });
//   } catch (error) {
//     if (error.code === "P2025" || error.code === "P2023") {
//       return res.status(404).json({
//         success: false,
//         message: "Event not found",
//       });
//     }

//     console.error("Add seats error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// // GET BOOKINGS OF ONE EVENT (ADMIN)  ->  GET /api/events/:id/bookings
// const getEventBookings = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const event = await prisma.event.findUnique({ where: { id } });

//     if (!event) {
//       return res.status(404).json({
//         success: false,
//         message: "Event not found",
//       });
//     }

//     const bookings = await prisma.booking.findMany({
//       where: { eventId: id },
//       include: {
//         user: { select: { id: true, name: true, email: true } },
//       },
//       orderBy: { bookedAt: "desc" },
//     });

//     return res.status(200).json({
//       success: true,
//       count: bookings.length,
//       event,
//       bookings,
//     });
//   } catch (error) {
//     if (error.code === "P2023") {
//       return res.status(404).json({
//         success: false,
//         message: "Event not found",
//       });
//     }

//     console.error("Get event bookings error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// // Then add them to module.exports:
// // module.exports = { createEvent, getEvents, getEventById, updateEvent, deleteEvent, addSeats, getEventBookings };


// // ============================================================
// // 2) UPDATE routes/eventRoutes.js
// // ============================================================
// //
// // const { createEvent, getEvents, getEventById, updateEvent, deleteEvent,
// //         addSeats, getEventBookings } = require("../controllers/eventController");
// //
// // // Public
// // router.get("/", getEvents);
// // // (if you add GET /search later, put it HERE, above "/:id")
// // router.get("/:id", getEventById);
// //
// // // Admin
// // router.post("/", protect, adminOnly, createEvent);
// // router.put("/:id", protect, adminOnly, updateEvent);
// // router.delete("/:id", protect, adminOnly, deleteEvent);
// // router.post("/:id/add-seats", protect, adminOnly, addSeats);
// // router.get("/:id/bookings", protect, adminOnly, getEventBookings);

// module.exports = {
//   createEvent,
//   getEvents,
//   getEventById,
//   updateEvent,
//   deleteEvent,
//   addSeats,
//   getEventBookings
// };







// backend/src/controllers/eventController.js
const prisma = require("../config/prisma");

const VALID_CATEGORIES = ["CONCERT", "CONFERENCE", "SPORTS", "THEATRE", "WORKSHOP", "OTHER"];
const MAX_PRICE = 99999999.99; // Decimal(10, 2)

const isNonEmptyString = (v) => typeof v === "string" && v.trim().length > 0;

const fail = (res, status, message) => res.status(status).json({ success: false, message });
const serverError = (res) => fail(res, 500, "Internal server error");

// Prisma throws P2023 when the :id in the URL is not a valid UUID
const isBadId = (error) => error.code === "P2023";

// ------------------------------------------------------------
// CREATE EVENT (ADMIN)
// ------------------------------------------------------------
const createEvent = async (req, res) => {
  try {
    const { eventCode, name, venue, category, dateTime, endTime, ticketPrice, seatsAvailable } = req.body;

    if (
      !isNonEmptyString(eventCode) ||
      !isNonEmptyString(name) ||
      !isNonEmptyString(venue) ||
      !category ||
      !dateTime ||
      !endTime ||
      ticketPrice === undefined ||
      seatsAvailable === undefined
    ) {
      return fail(res, 400, "All event fields are required");
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return fail(res, 400, "Invalid event category");
    }

    const startDate = new Date(dateTime);
    const finishDate = new Date(endTime);
    const price = Number(ticketPrice);
    const seats = Number(seatsAvailable);

    if (
      isNaN(startDate.getTime()) ||
      isNaN(finishDate.getTime()) ||
      finishDate <= startDate ||
      !Number.isFinite(price) ||
      price < 0 ||
      price > MAX_PRICE ||
      !Number.isInteger(seats) ||
      seats <= 0
    ) {
      return fail(res, 400, "Invalid event details");
    }

    const event = await prisma.event.create({
      data: {
        eventCode: eventCode.trim(),
        name: name.trim(),
        venue: venue.trim(),
        category,
        dateTime: startDate,
        endTime: finishDate,
        ticketPrice: price,
        seatsAvailable: seats,
      },
    });

    return res.status(201).json({ success: true, message: "Event created successfully", event });
  } catch (error) {
    if (error.code === "P2002") return fail(res, 409, "Event code already exists");

    console.error("Create event error:", error);
    return serverError(res);
  }
};

// ------------------------------------------------------------
// GET ALL EVENTS (PUBLIC)   optional: ?upcoming=true
// ------------------------------------------------------------
const getEvents = async (req, res) => {
  try {
    const where = { isDeleted: false };

    if (req.query.upcoming === "true") {
      where.dateTime = { gt: new Date() };
    }

    const events = await prisma.event.findMany({
      where,
      orderBy: { dateTime: "asc" },
    });

    return res.status(200).json({ success: true, count: events.length, events });
  } catch (error) {
    console.error("Get events error:", error);
    return serverError(res);
  }
};

// ------------------------------------------------------------
// SEARCH EVENTS (PUBLIC)
// GET /api/events/search?name=&venue=&category=&startDate=&endDate=&minPrice=&maxPrice=
// ------------------------------------------------------------
const searchEvents = async (req, res) => {
  try {
    const { name, venue, category, startDate, endDate, minPrice, maxPrice } = req.query;
    const where = { isDeleted: false };

    if (isNonEmptyString(name)) {
      where.name = { contains: name.trim(), mode: "insensitive" };
    }

    if (isNonEmptyString(venue)) {
      where.venue = { contains: venue.trim(), mode: "insensitive" };
    }

    if (category) {
      if (!VALID_CATEGORIES.includes(category)) {
        return fail(res, 400, "Invalid event category");
      }
      where.category = category;
    }

    if (startDate || endDate) {
      where.dateTime = {};

      if (startDate) {
        const from = new Date(startDate);
        if (isNaN(from.getTime())) return fail(res, 400, "Invalid start date");
        where.dateTime.gte = from;
      }

      if (endDate) {
        // A plain date like 2027-01-31 should include the whole day
        const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(endDate);
        const to = new Date(dateOnly ? `${endDate}T23:59:59.999` : endDate);
        if (isNaN(to.getTime())) return fail(res, 400, "Invalid end date");
        where.dateTime.lte = to;
      }

      if (where.dateTime.gte && where.dateTime.lte && where.dateTime.gte > where.dateTime.lte) {
        return fail(res, 400, "Start date must be before end date");
      }
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.ticketPrice = {};

      if (minPrice !== undefined && minPrice !== "") {
        const min = Number(minPrice);
        if (!Number.isFinite(min) || min < 0) return fail(res, 400, "Invalid minimum price");
        where.ticketPrice.gte = min;
      }

      if (maxPrice !== undefined && maxPrice !== "") {
        const max = Number(maxPrice);
        if (!Number.isFinite(max) || max < 0) return fail(res, 400, "Invalid maximum price");
        where.ticketPrice.lte = max;
      }

      if (
        where.ticketPrice.gte !== undefined &&
        where.ticketPrice.lte !== undefined &&
        where.ticketPrice.gte > where.ticketPrice.lte
      ) {
        return fail(res, 400, "Minimum price cannot be more than maximum price");
      }
    }

    const events = await prisma.event.findMany({ where, orderBy: { dateTime: "asc" } });

    return res.status(200).json({ success: true, count: events.length, events });
  } catch (error) {
    console.error("Search events error:", error);
    return serverError(res);
  }
};

// ------------------------------------------------------------
// GET SINGLE EVENT (PUBLIC)
// A deleted event is still returned (with isDeleted: true) so the page can say
// it was cancelled, but the admin's reason is not exposed publicly.
// ------------------------------------------------------------
const getEventById = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({ where: { id: req.params.id } });

    if (!event) return fail(res, 404, "Event not found");

    const { deletionReason, ...publicEvent } = event;

    return res.status(200).json({ success: true, event: publicEvent });
  } catch (error) {
    if (isBadId(error)) return fail(res, 404, "Event not found");

    console.error("Get event error:", error);
    return serverError(res);
  }
};

// ------------------------------------------------------------
// UPDATE EVENT (ADMIN)
// ------------------------------------------------------------
const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { eventCode, name, venue, category, dateTime, endTime, ticketPrice, seatsAvailable } = req.body;

    const existingEvent = await prisma.event.findUnique({ where: { id } });

    if (!existingEvent) return fail(res, 404, "Event not found");
    if (existingEvent.isDeleted) return fail(res, 400, "This event has been deleted");

    for (const [label, value] of [["event code", eventCode], ["name", name], ["venue", venue]]) {
      if (value !== undefined && !isNonEmptyString(value)) {
        return fail(res, 400, `Invalid ${label}`);
      }
    }

    if (category !== undefined && !VALID_CATEGORIES.includes(category)) {
      return fail(res, 400, "Invalid event category");
    }

    if (
      ticketPrice !== undefined &&
      (!Number.isFinite(Number(ticketPrice)) || Number(ticketPrice) < 0 || Number(ticketPrice) > MAX_PRICE)
    ) {
      return fail(res, 400, "Invalid ticket price");
    }

    if (seatsAvailable !== undefined && (!Number.isInteger(Number(seatsAvailable)) || Number(seatsAvailable) < 0)) {
      return fail(res, 400, "Invalid available seats");
    }

    const startDate = dateTime !== undefined ? new Date(dateTime) : existingEvent.dateTime;
    const finishDate = endTime !== undefined ? new Date(endTime) : existingEvent.endTime;

    if (isNaN(startDate.getTime()) || isNaN(finishDate.getTime()) || finishDate <= startDate) {
      return fail(res, 400, "Invalid event dates");
    }

    const event = await prisma.event.update({
      where: { id },
      data: {
        ...(eventCode !== undefined && { eventCode: eventCode.trim() }),
        ...(name !== undefined && { name: name.trim() }),
        ...(venue !== undefined && { venue: venue.trim() }),
        ...(category !== undefined && { category }),
        ...(dateTime !== undefined && { dateTime: startDate }),
        ...(endTime !== undefined && { endTime: finishDate }),
        ...(ticketPrice !== undefined && { ticketPrice: Number(ticketPrice) }),
        ...(seatsAvailable !== undefined && { seatsAvailable: Number(seatsAvailable) }),
      },
    });

    return res.status(200).json({ success: true, message: "Event updated successfully", event });
  } catch (error) {
    if (error.code === "P2002") return fail(res, 409, "Event code already exists");
    if (isBadId(error)) return fail(res, 404, "Event not found");

    console.error("Update event error:", error);
    return serverError(res);
  }
};

// ------------------------------------------------------------
// DELETE EVENT (ADMIN)   body: { "reason": "..." }  (required)
//  - no bookings  -> event is removed completely
//  - has bookings -> event is marked deleted, confirmed bookings are cancelled
//                    and each stores the reason so customers can see it
// ------------------------------------------------------------
const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const reason = typeof req.body?.reason === "string" ? req.body.reason.trim() : "";

    if (reason.length < 10 || reason.length > 500) {
      return fail(res, 400, "Please give a reason for deleting this event (10 to 500 characters)");
    }

    const result = await prisma.$transaction(async (tx) => {
      const event = await tx.event.findFirst({ where: { id, isDeleted: false } });

      if (!event) throw new Error("EVENT_NOT_FOUND");

      const bookingCount = await tx.booking.count({ where: { eventId: id } });

      if (bookingCount === 0) {
        await tx.event.delete({ where: { id } });
        return { cancelledBookings: 0 };
      }

      const cancelled = await tx.booking.updateMany({
        where: { eventId: id, status: "CONFIRMED" },
        data: { status: "CANCELLED", cancellationReason: reason },
      });

      await tx.event.update({
        where: { id },
        data: { isDeleted: true, deletedAt: new Date(), deletionReason: reason },
      });

      return { cancelledBookings: cancelled.count };
    });

    return res.status(200).json({
      success: true,
      message:
        result.cancelledBookings > 0
          ? `Event deleted. ${result.cancelledBookings} booking(s) cancelled and customers can see your reason.`
          : "Event deleted successfully",
      cancelledBookings: result.cancelledBookings,
    });
  } catch (error) {
    if (error.message === "EVENT_NOT_FOUND" || isBadId(error) || error.code === "P2025") {
      return fail(res, 404, "Event not found");
    }

    console.error("Delete event error:", error);
    return serverError(res);
  }
};

// ------------------------------------------------------------
// ADD SEATS (ADMIN)   body: { "seats": 50 }
// ------------------------------------------------------------
const addSeats = async (req, res) => {
  try {
    const { id } = req.params;
    const seats = Number(req.body.seats);

    if (!Number.isInteger(seats) || seats <= 0) {
      return fail(res, 400, "Seats must be a whole number of at least 1");
    }

    const updated = await prisma.event.updateMany({
      where: { id, isDeleted: false },
      data: { seatsAvailable: { increment: seats } },
    });

    if (updated.count === 0) return fail(res, 404, "Event not found");

    const event = await prisma.event.findUnique({ where: { id } });

    return res.status(200).json({ success: true, message: `${seats} seats added successfully`, event });
  } catch (error) {
    if (isBadId(error)) return fail(res, 404, "Event not found");

    console.error("Add seats error:", error);
    return serverError(res);
  }
};

// ------------------------------------------------------------
// GET BOOKINGS OF ONE EVENT (ADMIN)  -  works for deleted events too (history)
// ------------------------------------------------------------
const getEventBookings = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({ where: { id } });

    if (!event) return fail(res, 404, "Event not found");

    const bookings = await prisma.booking.findMany({
      where: { eventId: id },
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: { bookedAt: "desc" },
    });

    return res.status(200).json({ success: true, count: bookings.length, event, bookings });
  } catch (error) {
    if (isBadId(error)) return fail(res, 404, "Event not found");

    console.error("Get event bookings error:", error);
    return serverError(res);
  }
};

module.exports = {
  createEvent,
  getEvents,
  searchEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  addSeats,
  getEventBookings,
};