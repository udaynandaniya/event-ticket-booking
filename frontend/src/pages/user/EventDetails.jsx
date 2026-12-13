// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { getEventById } from "../../services/eventService";
// import { createBooking } from "../../services/bookingService";

// function EventDetails() {
//   const { id } = useParams();

//   const [event, setEvent] = useState(null);
//   const [tickets, setTickets] = useState(1);
//   const [loading, setLoading] = useState(true);
//   const [booking, setBooking] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const response = await getEventById(id);
//         setEvent(response.event);
//       } catch (err) {
//         setError(err.response?.data?.message || "Failed to load event");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEvent();
//   }, [id]);

//   const handleBooking = async () => {
//     setMessage("");
//     setError("");

//     try {
//       setBooking(true);

//       const response = await createBooking(id, Number(tickets));

//       setMessage(response.message || "Tickets booked successfully!");

//       const updatedEvent = await getEventById(id);
//       setEvent(updatedEvent.event);
//     } catch (err) {
//       setError(err.response?.data?.message || "Booking failed");
//     } finally {
//       setBooking(false);
//     }
//   };

//   if (loading) {
//     return <div className="p-8 text-center">Loading event...</div>;
//   }

//   if (error && !event) {
//     return <div className="p-8 text-center text-red-600">{error}</div>;
//   }

//   if (!event) {
//     return <div className="p-8 text-center">Event not found.</div>;
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 px-5 py-10">
//       <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm">
//         <Link to="/events" className="text-blue-600 hover:underline">
//           Back to Events
//         </Link>

//         <h1 className="mt-6 text-3xl font-bold text-slate-800">
//           {event.name}
//         </h1>

//         <p className="mt-3 text-slate-500">{event.eventCode}</p>

//         <div className="mt-6 space-y-3 text-slate-600">
//           <p>Category: {event.category}</p>
//           <p>Venue: {event.venue}</p>
//           <p>Date: {new Date(event.dateTime).toLocaleString()}</p>
//           <p>End: {new Date(event.endTime).toLocaleString()}</p>
//           <p>
//             Ticket Price: ₹{Number(event.ticketPrice).toFixed(2)}
//           </p>
//           <p>Available Seats: {event.seatsAvailable}</p>
//         </div>

//         <div className="mt-8 border-t pt-6">
//           <h2 className="text-xl font-semibold text-slate-800">
//             Book Tickets
//           </h2>

//           {event.seatsAvailable > 0 ? (
//             <>
//               <label className="mt-4 block text-sm font-medium text-slate-700">
//                 Number of Tickets
//               </label>

//               <input
//                 type="number"
//                 min="1"
//                 max={event.seatsAvailable}
//                 value={tickets}
//                 onChange={(e) => setTickets(e.target.value)}
//                 className="mt-2 w-full rounded-lg border border-slate-300 p-3"
//               />

//               <p className="mt-4 font-semibold text-slate-800">
//                 Total: ₹
//                 {(Number(event.ticketPrice) * Number(tickets || 0)).toFixed(2)}
//               </p>

//               <button
//                 onClick={handleBooking}
//                 disabled={
//                   booking ||
//                   !Number.isInteger(Number(tickets)) ||
//                   Number(tickets) < 1 ||
//                   Number(tickets) > event.seatsAvailable
//                 }
//                 className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {booking ? "Booking..." : "Confirm Booking"}
//               </button>
//             </>
//           ) : (
//             <p className="mt-4 text-red-600">No seats available.</p>
//           )}

//           {message && (
//             <p className="mt-4 text-green-600">{message}</p>
//           )}

//           {error && (
//             <p className="mt-4 text-red-600">{error}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default EventDetails;






// Save as: src/pages/user/EventDetails.jsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useAuth } from "../../context/AuthContext";
import { getEventById } from "../../services/eventService";
import { createBooking } from "../../services/bookingService";
import { CategoryImage, getCategory } from "../../utils/eventCategories";
import { formatDateTime, formatPrice } from "../../utils/format";

const formatDuration = (start, end) => {
  const minutes = Math.round((new Date(end) - new Date(start)) / 60000);
  if (!Number.isFinite(minutes) || minutes <= 0) return "";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h ? `${h}h` : "", m ? `${m}m` : ""].filter(Boolean).join(" ");
};

function ConfirmModal({ event, tickets, busy, error, onClose, onConfirm }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !busy && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  const total = Number(event.ticketPrice) * tickets;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/60 sm:items-center sm:p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"
      >
        <h2 id="confirm-title" className="text-lg font-bold text-slate-900">
          Confirm your booking
        </h2>
        <p className="mt-1 text-sm text-slate-500">{event.name}</p>

        <dl className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Tickets</dt>
            <dd className="font-semibold text-slate-900">{tickets}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Price per ticket</dt>
            <dd className="font-semibold text-slate-900">{formatPrice(event.ticketPrice)}</dd>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base">
            <dt className="font-semibold text-slate-700">Total</dt>
            <dd className="font-extrabold text-slate-900">{formatPrice(total)}</dd>
          </div>
        </dl>

        {error && (
          <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Go back
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
          >
            {busy ? "Booking..." : "Confirm booking"}
          </button>
        </div>
      </div>
    </div>
  );
}

function EventDetails() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tickets, setTickets] = useState(1);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [bookError, setBookError] = useState("");
  const [booked, setBooked] = useState(null);

  const loadEvent = async (silent = false) => {
    if (!silent) {
      setLoading(true);
      setError("");
    }
    try {
      const res = await getEventById(id);
      setEvent(res.event);
    } catch (err) {
      if (!silent) setError(err.response?.data?.message || "Failed to load this event");
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    loadEvent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Keep the ticket count inside the seats that are actually left
  useEffect(() => {
    if (event && event.seatsAvailable > 0 && tickets > event.seatsAvailable) {
      setTickets(event.seatsAvailable);
    }
  }, [event, tickets]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="mx-auto max-w-6xl animate-pulse px-5 py-10">
          <div className="h-64 rounded-2xl bg-slate-200" />
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="h-64 rounded-2xl bg-slate-200 lg:col-span-2" />
            <div className="h-64 rounded-2xl bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="mx-auto max-w-xl px-5 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900">{error || "Event not found"}</h1>
          <p className="mt-2 text-slate-500">The event may have been removed.</p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => loadEvent()}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Try again
            </button>
            <Link to="/events" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
              Back to events
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const meta = getCategory(event.category);
  const deleted = Boolean(event.isDeleted);
  const started = new Date(event.dateTime) <= new Date();
  const soldOut = event.seatsAvailable <= 0;
  const canBook = !deleted && !started && !soldOut;

  const blockedReason = deleted
    ? "This event has been cancelled by the organiser."
    : started
    ? "This event has already started, so booking is closed."
    : soldOut
    ? "This event is sold out."
    : "";

  const maxTickets = Math.max(event.seatsAvailable, 1);
  const total = Number(event.ticketPrice) * tickets;
  const duration = formatDuration(event.dateTime, event.endTime);

  const changeTickets = (value) => {
    const n = Number(value);
    if (!Number.isFinite(n)) return;
    setTickets(Math.min(Math.max(Math.floor(n), 1), maxTickets));
  };

  const handleBook = async () => {
    setBusy(true);
    setBookError("");
    try {
      const res = await createBooking(event.id, tickets);
      setBooked(res.booking);
      setEvent((prev) => ({
        ...prev,
        seatsAvailable: res.booking?.event?.seatsAvailable ?? Math.max(prev.seatsAvailable - tickets, 0),
      }));
      setConfirmOpen(false);
    } catch (err) {
      setBookError(err.response?.data?.message || "Booking failed. Please try again.");
      loadEvent(true); // refresh seats in case they changed
    } finally {
      setBusy(false);
    }
  };

  const details = [
    { label: "Venue", value: event.venue },
    { label: "Starts", value: formatDateTime(event.dateTime) },
    { label: "Ends", value: formatDateTime(event.endTime) },
    ...(duration ? [{ label: "Duration", value: duration }] : []),
    { label: "Seats left", value: soldOut ? "None" : event.seatsAvailable },
    { label: "Event code", value: event.eventCode },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero */}
      <CategoryImage category={event.category} className="h-60 sm:h-72">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/20" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-6xl px-5 pb-8">
            <Link to="/events" className="text-sm font-medium text-slate-200 hover:text-white">
              ← Back to events
            </Link>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${meta.badge}`}>{meta.label}</span>
              {deleted && <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">Cancelled</span>}
              {!deleted && started && <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-white">Started</span>}
              {canBook && event.seatsAvailable <= 20 && (
                <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
                  Only {event.seatsAvailable} left
                </span>
              )}
              {!deleted && !started && soldOut && (
                <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">Sold out</span>
              )}
            </div>
            <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{event.name}</h1>
          </div>
        </div>
      </CategoryImage>

      <main className="mx-auto grid max-w-6xl gap-6 px-5 py-8 lg:grid-cols-3">
        {/* Details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">Event details</h2>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="text-sm text-slate-400">{d.label}</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">{d.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Booking panel */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          {booked ? (
            <div className="text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">
                ✓
              </span>
              <h2 className="mt-4 text-xl font-bold text-slate-900">Booking confirmed</h2>
              <p className="mt-1 text-sm text-slate-500">
                {booked.tickets} {booked.tickets === 1 ? "ticket" : "tickets"} for {event.name}
              </p>
              <p className="mt-3 text-2xl font-extrabold text-slate-900">{formatPrice(booked.totalPrice)}</p>
              <div className="mt-6 flex flex-col gap-3">
                <Link to="/bookings" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
                  View my bookings
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setBooked(null);
                    setTickets(1);
                  }}
                  disabled={!canBook}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Book more tickets
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-400">Ticket price</p>
                  <p className="text-3xl font-extrabold text-slate-900">{formatPrice(event.ticketPrice)}</p>
                </div>
              </div>

              {!canBook && (
                <p role="status" className="mt-5 rounded-lg bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700">
                  {blockedReason}
                </p>
              )}

              {canBook && (
                <div className="mt-6">
                  <label htmlFor="tickets" className="text-sm font-medium text-slate-700">
                    Number of tickets
                  </label>
                  <div className="mt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => changeTickets(tickets - 1)}
                      disabled={tickets <= 1}
                      aria-label="Decrease tickets"
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 text-xl font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                    >
                      −
                    </button>
                    <input
                      id="tickets"
                      type="number"
                      min="1"
                      max={maxTickets}
                      value={tickets}
                      onChange={(e) => changeTickets(e.target.value)}
                      className="h-11 w-20 rounded-lg border border-slate-300 text-center text-lg font-bold text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    />
                    <button
                      type="button"
                      onClick={() => changeTickets(tickets + 1)}
                      disabled={tickets >= maxTickets}
                      aria-label="Increase tickets"
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 text-xl font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{event.seatsAvailable} seats available</p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-sm text-slate-500">
                      {tickets} × {formatPrice(event.ticketPrice)}
                    </span>
                    <span className="text-xl font-extrabold text-slate-900">{formatPrice(total)}</span>
                  </div>
                </div>
              )}

              {isAuthenticated ? (
                <button
                  type="button"
                  disabled={!canBook}
                  onClick={() => {
                    setBookError("");
                    setConfirmOpen(true);
                  }}
                  className="mt-6 w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {deleted ? "Event cancelled" : started ? "Event started" : soldOut ? "Sold out" : "Book tickets"}
                </button>
              ) : (
                <Link
                  to="/login"
                  className="mt-6 block w-full rounded-lg bg-indigo-600 px-5 py-3 text-center font-semibold text-white hover:bg-indigo-500"
                >
                  Log in to book
                </Link>
              )}

              {bookError && !confirmOpen && (
                <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {bookError}
                </p>
              )}
            </>
          )}
        </aside>
      </main>

      {confirmOpen && (
        <ConfirmModal
          event={event}
          tickets={tickets}
          busy={busy}
          error={bookError}
          onClose={() => setConfirmOpen(false)}
          onConfirm={handleBook}
        />
      )}
    </div>
  );
}

export default EventDetails;