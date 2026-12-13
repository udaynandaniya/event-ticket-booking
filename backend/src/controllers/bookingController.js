const prisma = require("../config/prisma");

const fail = (res, status, message) => res.status(status).json({ success: false, message });

const createBooking = async (req, res) => {
  try {
    const eventId = req.params.id;
    const tickets = Number(req.body.tickets); // accepts 2 or "2"

    if (!Number.isInteger(tickets) || tickets < 1) {
      return fail(res, 400, "Tickets must be a whole number of at least 1");
    }

    const booking = await prisma.$transaction(async (tx) => {
      const event = await tx.event.findUnique({ where: { id: eventId } });

      if (!event) throw new Error("EVENT_NOT_FOUND");
      if (event.isDeleted) throw new Error("EVENT_DELETED");
      if (new Date(event.dateTime) <= new Date()) throw new Error("EVENT_EXPIRED");
      if (event.seatsAvailable < tickets) throw new Error("INSUFFICIENT_SEATS");

      const updated = await tx.event.updateMany({
        where: { id: eventId, isDeleted: false, seatsAvailable: { gte: tickets } },
        data: { seatsAvailable: { decrement: tickets } },
      });

      if (updated.count === 0) throw new Error("INSUFFICIENT_SEATS");

      const price = Number(event.ticketPrice);

      return tx.booking.create({
        data: {
          userId: req.user.userId,
          eventId,
          tickets,
          ticketPrice: price,
          totalPrice: price * tickets,
        },
        include: { event: true },
      });
    });

    return res.status(201).json({ success: true, message: "Tickets booked successfully", booking });
  } catch (error) {
    if (error.message === "EVENT_NOT_FOUND" || error.code === "P2023") return fail(res, 404, "Event not found");
    if (error.message === "EVENT_DELETED") return fail(res, 400, "This event has been cancelled");
    if (error.message === "EVENT_EXPIRED") return fail(res, 400, "Cannot book a past event");
    if (error.message === "INSUFFICIENT_SEATS") return fail(res, 400, "Not enough seats available");

    console.error("Create booking error:", error);
    return fail(res, 500, "Internal server error");
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: { userId: req.user.userId },
      include: { event: true },
      orderBy: { bookedAt: "desc" },
    });

    return res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    console.error("Get my bookings error:", error);
    return fail(res, 500, "Internal server error");
  }
};


const getAllBookings = async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        event: true,
      },
      orderBy: { bookedAt: "desc" },
    });

    return res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    console.error("Get all bookings error:", error);
    return fail(res, 500, "Internal server error");
  }
};


const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await prisma.$transaction(async (tx) => {
      const existing = await tx.booking.findFirst({
        where: { id, userId: req.user.userId },
        include: { event: true },
      });

      if (!existing) throw new Error("BOOKING_NOT_FOUND");
      if (existing.status === "CANCELLED") throw new Error("ALREADY_CANCELLED");

      const event = existing.event;

      if (!event || event.isDeleted || new Date(event.dateTime) <= new Date()) {
        throw new Error("CANCELLATION_CLOSED");
      }

      const flipped = await tx.booking.updateMany({
        where: { id, status: "CONFIRMED" },
        data: { status: "CANCELLED" },
      });

      if (flipped.count === 0) throw new Error("ALREADY_CANCELLED");

      await tx.event.update({
        where: { id: existing.eventId },
        data: { seatsAvailable: { increment: existing.tickets } },
      });

      return tx.booking.findUnique({ where: { id }, include: { event: true } });
    });

    return res.status(200).json({ success: true, message: "Booking cancelled successfully", booking });
  } catch (error) {
    if (error.message === "BOOKING_NOT_FOUND" || error.code === "P2023") return fail(res, 404, "Booking not found");
    if (error.message === "ALREADY_CANCELLED") return fail(res, 400, "Booking is already cancelled");
    if (error.message === "CANCELLATION_CLOSED") {
      return fail(res, 400, "Cannot cancel booking after event has started");
    }

    console.error("Cancel booking error:", error);
    return fail(res, 500, "Internal server error");
  }
};

module.exports = { createBooking, getMyBookings, getAllBookings, cancelBooking };