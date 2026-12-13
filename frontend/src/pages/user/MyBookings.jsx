// // //C:\Users\ABC\Downloads\event-ticket-booking\frontend\src\pages\user\MyBookings.jsx
// // import { useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // import {
// //   getMyBookings,
// //   cancelBooking,
// // } from "../../services/bookingService";
// // import Navbar from "../../components/Navbar";

// // function MyBookings() {
// //   const [bookings, setBookings] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [message, setMessage] = useState("");
// //   const [cancelling, setCancelling] = useState(null);

// //   const fetchBookings = async () => {
// //     try {
// //       const response = await getMyBookings();
// //       setBookings(response.bookings || []);
// //     } catch (err) {
// //       setError(
// //         err.response?.data?.message || "Failed to load bookings"
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchBookings();
// //   }, []);

// //   const handleCancel = async (bookingId) => {
// //     const confirmCancel = window.confirm(
// //       "Are you sure you want to cancel this booking?"
// //     );

// //     if (!confirmCancel) return;

// //     try {
// //       setCancelling(bookingId);
// //       setError("");
// //       setMessage("");

// //       const response = await cancelBooking(bookingId);

// //       setMessage(response.message || "Booking cancelled successfully");

// //       await fetchBookings();
// //     } catch (err) {
// //       setError(
// //         err.response?.data?.message || "Failed to cancel booking"
// //       );
// //     } finally {
// //       setCancelling(null);
// //     }
// //   };

// //   if (loading) {
// //     return <div className="p-8 text-center">Loading bookings...</div>;
// //   }

// //   return (
    
// //     <div className="min-h-screen bg-slate-50">
// //         <Navbar />
// //       <div className="mx-auto max-w-6xl px-5 py-10">

// //         <div className="mb-8">
// //           <h1 className="text-3xl font-bold text-slate-800">
// //             My Bookings
// //           </h1>

// //           <p className="mt-2 text-slate-500">
// //             View and manage your event bookings.
// //           </p>
// //         </div>

// //         {message && (
// //           <p className="mb-5 rounded-lg bg-green-100 p-3 text-green-700">
// //             {message}
// //           </p>
// //         )}

// //         {error && (
// //           <p className="mb-5 rounded-lg bg-red-100 p-3 text-red-700">
// //             {error}
// //           </p>
// //         )}

// //         {bookings.length === 0 ? (
// //           <div className="rounded-xl bg-white p-10 text-center shadow-sm">
// //             <h2 className="text-xl font-semibold text-slate-700">
// //               No bookings yet
// //             </h2>

// //             <p className="mt-2 text-slate-500">
// //               Explore upcoming events and book your tickets.
// //             </p>

// //             <Link
// //               to="/events"
// //               className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
// //             >
// //               Explore Events
// //             </Link>
// //           </div>
// //         ) : (
// //           <div className="space-y-5">
// //             {bookings.map((booking) => (
// //               <div
// //                 key={booking.id}
// //                 className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
// //               >
// //                 <div className="flex flex-col justify-between gap-4 sm:flex-row">

// //                   <div>
// //                     <h2 className="text-xl font-bold text-slate-800">
// //                       {booking.event?.name || "Event"}
// //                     </h2>

// //                     <p className="mt-2 text-sm text-slate-500">
// //                       Event Code: {booking.event?.eventCode}
// //                     </p>

// //                     <p className="mt-2 text-slate-600">
// //                       Venue: {booking.event?.venue}
// //                     </p>

// //                     <p className="mt-2 text-slate-600">
// //                       Event Date:{" "}
// //                       {booking.event?.dateTime
// //                         ? new Date(
// //                             booking.event.dateTime
// //                           ).toLocaleString()
// //                         : "N/A"}
// //                     </p>
// //                   </div>

// //                   <div className="sm:text-right">
// //                     <span
// //                       className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
// //                         booking.status === "CONFIRMED"
// //                           ? "bg-green-100 text-green-700"
// //                           : "bg-red-100 text-red-700"
// //                       }`}
// //                     >
// //                       {booking.status}
// //                     </span>

// //                     <p className="mt-4 text-slate-600">
// //                       Tickets: {booking.tickets}
// //                     </p>

// //                     <p className="mt-2 text-lg font-bold text-slate-800">
// //                       ₹{Number(booking.totalPrice).toFixed(2)}
// //                     </p>

// //                     <p className="mt-2 text-xs text-slate-500">
// //                       Booked:{" "}
// //                       {new Date(booking.bookedAt).toLocaleString()}
// //                     </p>
// //                   </div>

// //                 </div>

// //                 {booking.status === "CONFIRMED" &&
// //                   booking.event?.dateTime &&
// //                   new Date(booking.event.dateTime) > new Date() && (
// //                     <div className="mt-5 border-t pt-5">
// //                       <button
// //                         onClick={() => handleCancel(booking.id)}
// //                         disabled={cancelling === booking.id}
// //                         className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
// //                       >
// //                         {cancelling === booking.id
// //                           ? "Cancelling..."
// //                           : "Cancel Booking"}
// //                       </button>
// //                     </div>
// //                   )}
// //               </div>
// //             ))}
// //           </div>
// //         )}

// //       </div>
// //     </div>
// //   );
// // }

// // export default MyBookings;


// // Save as: src/pages/user/MyBookings.jsx
// import { useEffect, useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import { getMyBookings, cancelBooking } from "../../services/bookingService";
// import Navbar from "../../components/Navbar";
// import { CategoryImage, getCategory } from "../../utils/eventCategories";
// import { formatDateTime, formatPrice } from "../../utils/format";

// const TABS = [
//   { key: "UPCOMING", label: "Upcoming" },
//   { key: "PAST", label: "Past" },
//   { key: "CANCELLED", label: "Cancelled" },
// ];

// // A booking belongs to exactly one tab.
// const getGroup = (b) => {
//   if (b.status === "CANCELLED") return "CANCELLED";
//   return b.event?.dateTime && new Date(b.event.dateTime) > new Date() ? "UPCOMING" : "PAST";
// };

// function SkeletonCard() {
//   return (
//     <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 sm:flex-row">
//       <div className="h-36 bg-slate-200 sm:h-auto sm:w-56" />
//       <div className="flex-1 space-y-3 p-6">
//         <div className="h-5 w-1/2 rounded bg-slate-200" />
//         <div className="h-4 w-2/3 rounded bg-slate-200" />
//         <div className="h-4 w-1/3 rounded bg-slate-200" />
//       </div>
//     </div>
//   );
// }

// function CancelModal({ booking, busy, error, onClose, onConfirm }) {
//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && !busy && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [busy, onClose]);

//   return (
//     <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/60 sm:items-center sm:p-5">
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="cancel-title"
//         className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"
//       >
//         <h2 id="cancel-title" className="text-lg font-bold text-slate-900">
//           Cancel this booking?
//         </h2>
//         <p className="mt-2 text-slate-600">
//           {booking.tickets} {booking.tickets === 1 ? "ticket" : "tickets"} for{" "}
//           <span className="font-semibold text-slate-900">{booking.event?.name}</span> will be cancelled and
//           the seats returned to the event.
//         </p>

//         {error && (
//           <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
//             {error}
//           </p>
//         )}

//         <div className="mt-6 flex justify-end gap-3">
//           <button
//             type="button"
//             onClick={onClose}
//             disabled={busy}
//             className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
//           >
//             Keep booking
//           </button>
//           <button
//             type="button"
//             onClick={onConfirm}
//             disabled={busy}
//             className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60"
//           >
//             {busy ? "Cancelling..." : "Cancel booking"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function BookingCard({ booking, group, onCancel }) {
//   const event = booking.event;
//   const meta = getCategory(event?.category);

//   const statusStyle = {
//     UPCOMING: "bg-emerald-100 text-emerald-700",
//     PAST: "bg-slate-200 text-slate-700",
//     CANCELLED: "bg-red-100 text-red-700",
//   }[group];
//   const statusText = { UPCOMING: "Confirmed", PAST: "Attended", CANCELLED: "Cancelled" }[group];

//   return (
//     <article
//       className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 sm:flex-row ${
//         group === "CANCELLED" ? "opacity-80" : ""
//       }`}
//     >
//       <CategoryImage category={event?.category} className="h-36 shrink-0 sm:h-auto sm:w-56">
//         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//         {group === "CANCELLED" && <div className="absolute inset-0 bg-slate-900/40" />}
//         <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${meta.badge}`}>
//           {meta.label}
//         </span>
//       </CategoryImage>

//       <div className="flex flex-1 flex-col p-5 sm:p-6">
//         <div className="flex flex-wrap items-start justify-between gap-3">
//           <div className="min-w-0">
//             <h2 className="text-xl font-bold text-slate-900">{event?.name || "Event unavailable"}</h2>
//             <p className="mt-1 text-xs text-slate-400">Event code: {event?.eventCode}</p>
//           </div>
//           <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle}`}>{statusText}</span>
//         </div>

//         <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
//           <div>
//             <dt className="text-slate-400">Venue</dt>
//             <dd className="font-medium text-slate-800">{event?.venue || "N/A"}</dd>
//           </div>
//           <div>
//             <dt className="text-slate-400">Event date</dt>
//             <dd className="font-medium text-slate-800">
//               {event?.dateTime ? formatDateTime(event.dateTime) : "N/A"}
//             </dd>
//           </div>
//           <div>
//             <dt className="text-slate-400">Tickets</dt>
//             <dd className="font-medium text-slate-800">
//               {booking.tickets} × {formatPrice(booking.ticketPrice)}
//             </dd>
//           </div>
//           <div>
//             <dt className="text-slate-400">Booked on</dt>
//             <dd className="font-medium text-slate-800">{formatDateTime(booking.bookedAt)}</dd>
//           </div>
//         </dl>

//         <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
//           <div>
//             <p className="text-xs text-slate-400">{group === "CANCELLED" ? "Total (cancelled)" : "Total paid"}</p>
//             <p
//               className={`text-xl font-extrabold ${
//                 group === "CANCELLED" ? "text-slate-400 line-through" : "text-slate-900"
//               }`}
//             >
//               {formatPrice(booking.totalPrice)}
//             </p>
//           </div>

//           <div className="flex gap-2">
//             {event?.id && (
//               <Link
//                 to={`/events/${event.id}`}
//                 className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//               >
//                 View event
//               </Link>
//             )}
//             {group === "UPCOMING" && (
//               <button
//                 type="button"
//                 onClick={() => onCancel(booking)}
//                 className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-300"
//               >
//                 Cancel booking
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </article>
//   );
// }

// function MyBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [tab, setTab] = useState("UPCOMING");
//   const [target, setTarget] = useState(null); // booking being cancelled
//   const [cancelling, setCancelling] = useState(false);
//   const [cancelError, setCancelError] = useState("");

//   const fetchBookings = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const response = await getMyBookings();
//       setBookings(response.bookings || []);
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to load bookings");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   useEffect(() => {
//     if (!message) return;
//     const t = setTimeout(() => setMessage(""), 4000);
//     return () => clearTimeout(t);
//   }, [message]);

//   const grouped = useMemo(() => {
//     const groups = { UPCOMING: [], PAST: [], CANCELLED: [] };
//     bookings.forEach((b) => groups[getGroup(b)].push(b));
//     // Upcoming: soonest first. Past and cancelled: most recent first.
//     groups.UPCOMING.sort((a, b) => new Date(a.event.dateTime) - new Date(b.event.dateTime));
//     groups.PAST.sort((a, b) => new Date(b.event?.dateTime || 0) - new Date(a.event?.dateTime || 0));
//     groups.CANCELLED.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));
//     return groups;
//   }, [bookings]);

//   const handleConfirmCancel = async () => {
//     setCancelling(true);
//     setCancelError("");
//     try {
//       const response = await cancelBooking(target.id);
//       // Swap in the updated booking instead of reloading the whole list
//       setBookings((list) =>
//         list.map((b) => (b.id === target.id ? response.booking || { ...b, status: "CANCELLED" } : b))
//       );
//       setMessage(response.message || "Booking cancelled successfully");
//       setTarget(null);
//     } catch (err) {
//       setCancelError(err.response?.data?.message || "Failed to cancel booking");
//     } finally {
//       setCancelling(false);
//     }
//   };

//   const closeModal = () => {
//     if (cancelling) return;
//     setTarget(null);
//     setCancelError("");
//   };

//   const emptyText = {
//     UPCOMING: { title: "No upcoming bookings", text: "Find an event and book your tickets." },
//     PAST: { title: "No past bookings", text: "Events you have attended will show up here." },
//     CANCELLED: { title: "No cancelled bookings", text: "Bookings you cancel will show up here." },
//   }[tab];

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />

//       <header className="bg-slate-950">
//         <div className="mx-auto max-w-5xl px-5 py-10">
//           <h1 className="text-3xl font-extrabold text-white">My bookings</h1>
//           <p className="mt-2 text-slate-300">View your tickets and manage your bookings.</p>
//         </div>
//       </header>

//       <main className="mx-auto max-w-5xl px-5 py-8">
//         {message && (
//           <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
//             {message}
//           </p>
//         )}

//         {error && (
//           <div role="alert" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
//             <span>{error}</span>
//             <button type="button" onClick={fetchBookings} className="font-semibold underline">
//               Try again
//             </button>
//           </div>
//         )}

//         {/* Tabs */}
//         <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Booking groups">
//           {TABS.map((t) => {
//             const active = tab === t.key;
//             return (
//               <button
//                 key={t.key}
//                 type="button"
//                 role="tab"
//                 aria-selected={active}
//                 onClick={() => setTab(t.key)}
//                 className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
//                   active
//                     ? "bg-indigo-600 text-white"
//                     : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
//                 }`}
//               >
//                 {t.label}
//                 {!loading && (
//                   <span
//                     className={`rounded-full px-2 py-0.5 text-xs ${
//                       active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
//                     }`}
//                   >
//                     {grouped[t.key].length}
//                   </span>
//                 )}
//               </button>
//             );
//           })}
//         </div>

//         <div className="mt-6 space-y-5">
//           {loading ? (
//             <>
//               <SkeletonCard />
//               <SkeletonCard />
//             </>
//           ) : grouped[tab].length === 0 ? (
//             <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-slate-200">
//               <h2 className="text-lg font-semibold text-slate-800">
//                 {bookings.length === 0 ? "No bookings yet" : emptyText.title}
//               </h2>
//               <p className="mt-1 text-slate-500">
//                 {bookings.length === 0 ? "Explore upcoming events and book your tickets." : emptyText.text}
//               </p>
//               {(bookings.length === 0 || tab === "UPCOMING") && (
//                 <Link
//                   to="/events"
//                   className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
//                 >
//                   Explore events
//                 </Link>
//               )}
//             </div>
//           ) : (
//             grouped[tab].map((b) => (
//               <BookingCard
//                 key={b.id}
//                 booking={b}
//                 group={tab}
//                 onCancel={(booking) => {
//                   setCancelError("");
//                   setTarget(booking);
//                 }}
//               />
//             ))
//           )}
//         </div>
//       </main>

//       {target && (
//         <CancelModal
//           booking={target}
//           busy={cancelling}
//           error={cancelError}
//           onClose={closeModal}
//           onConfirm={handleConfirmCancel}
//         />
//       )}
//     </div>
//   );
// }

// export default MyBookings;











// Save as: src/pages/user/MyBookings.jsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getMyBookings, cancelBooking } from "../../services/bookingService";
import Navbar from "../../components/Navbar";
import { CategoryImage, getCategory } from "../../utils/eventCategories";
import { formatDateTime, formatPrice } from "../../utils/format";

const TABS = [
  { key: "UPCOMING", label: "Upcoming" },
  { key: "PAST", label: "Past" },
  { key: "CANCELLED", label: "Cancelled" },
];

// A booking belongs to exactly one tab.
const getGroup = (b) => {
  if (b.status === "CANCELLED") return "CANCELLED";
  return b.event?.dateTime && new Date(b.event.dateTime) > new Date() ? "UPCOMING" : "PAST";
};

function SkeletonCard() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 sm:flex-row">
      <div className="h-36 bg-slate-200 sm:h-auto sm:w-56" />
      <div className="flex-1 space-y-3 p-6">
        <div className="h-5 w-1/2 rounded bg-slate-200" />
        <div className="h-4 w-2/3 rounded bg-slate-200" />
        <div className="h-4 w-1/3 rounded bg-slate-200" />
      </div>
    </div>
  );
}

function CancelModal({ booking, busy, error, onClose, onConfirm }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !busy && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/60 sm:items-center sm:p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-title"
        className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"
      >
        <h2 id="cancel-title" className="text-lg font-bold text-slate-900">
          Cancel this booking?
        </h2>
        <p className="mt-2 text-slate-600">
          {booking.tickets} {booking.tickets === 1 ? "ticket" : "tickets"} for{" "}
          <span className="font-semibold text-slate-900">{booking.event?.name}</span> will be cancelled and
          the seats returned to the event.
        </p>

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
            Keep booking
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60"
          >
            {busy ? "Cancelling..." : "Cancel booking"}
          </button>
        </div>
      </div>
    </div>
  );
}

function BookingCard({ booking, group, onCancel }) {
  const event = booking.event;
  const meta = getCategory(event?.category);

  const statusStyle = {
    UPCOMING: "bg-emerald-100 text-emerald-700",
    PAST: "bg-slate-200 text-slate-700",
    CANCELLED: "bg-red-100 text-red-700",
  }[group];
  const cancelledByOrganiser = group === "CANCELLED" && Boolean(booking.cancellationReason);
  const statusText = {
    UPCOMING: "Confirmed",
    PAST: "Attended",
    CANCELLED: cancelledByOrganiser ? "Event cancelled" : "Cancelled",
  }[group];

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 sm:flex-row ${
        group === "CANCELLED" ? "opacity-80" : ""
      }`}
    >
      <CategoryImage category={event?.category} className="h-36 shrink-0 sm:h-auto sm:w-56">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        {group === "CANCELLED" && <div className="absolute inset-0 bg-slate-900/40" />}
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${meta.badge}`}>
          {meta.label}
        </span>
      </CategoryImage>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl font-bold text-slate-900">{event?.name || "Event unavailable"}</h2>
            <p className="mt-1 text-xs text-slate-400">Event code: {event?.eventCode}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle}`}>{statusText}</span>
        </div>

        <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-400">Venue</dt>
            <dd className="font-medium text-slate-800">{event?.venue || "N/A"}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Event date</dt>
            <dd className="font-medium text-slate-800">
              {event?.dateTime ? formatDateTime(event.dateTime) : "N/A"}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">Tickets</dt>
            <dd className="font-medium text-slate-800">
              {booking.tickets} × {formatPrice(booking.ticketPrice)}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">Booked on</dt>
            <dd className="font-medium text-slate-800">{formatDateTime(booking.bookedAt)}</dd>
          </div>
        </dl>

        {cancelledByOrganiser && (
          <div role="note" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="text-sm font-semibold text-red-800">This event was cancelled by the organiser</p>
            <p className="mt-1 text-sm text-red-700">
              <span className="font-medium">Reason:</span> {booking.cancellationReason}
            </p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs text-slate-400">{group === "CANCELLED" ? "Total (cancelled)" : "Total paid"}</p>
            <p
              className={`text-xl font-extrabold ${
                group === "CANCELLED" ? "text-slate-400 line-through" : "text-slate-900"
              }`}
            >
              {formatPrice(booking.totalPrice)}
            </p>
          </div>

          <div className="flex gap-2">
            {event?.id && !event?.isDeleted && (
              <Link
                to={`/events/${event.id}`}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                View event
              </Link>
            )}
            {group === "UPCOMING" && (
              <button
                type="button"
                onClick={() => onCancel(booking)}
                className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-300"
              >
                Cancel booking
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [tab, setTab] = useState("UPCOMING");
  const [target, setTarget] = useState(null); // booking being cancelled
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");

  const fetchBookings = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getMyBookings();
      setBookings(response.bookings || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 4000);
    return () => clearTimeout(t);
  }, [message]);

  const grouped = useMemo(() => {
    const groups = { UPCOMING: [], PAST: [], CANCELLED: [] };
    bookings.forEach((b) => groups[getGroup(b)].push(b));
    // Upcoming: soonest first. Past and cancelled: most recent first.
    groups.UPCOMING.sort((a, b) => new Date(a.event.dateTime) - new Date(b.event.dateTime));
    groups.PAST.sort((a, b) => new Date(b.event?.dateTime || 0) - new Date(a.event?.dateTime || 0));
    groups.CANCELLED.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));
    return groups;
  }, [bookings]);

  const handleConfirmCancel = async () => {
    setCancelling(true);
    setCancelError("");
    try {
      const response = await cancelBooking(target.id);
      // Swap in the updated booking instead of reloading the whole list
      setBookings((list) =>
        list.map((b) => (b.id === target.id ? response.booking || { ...b, status: "CANCELLED" } : b))
      );
      setMessage(response.message || "Booking cancelled successfully");
      setTarget(null);
    } catch (err) {
      setCancelError(err.response?.data?.message || "Failed to cancel booking");
    } finally {
      setCancelling(false);
    }
  };

  const closeModal = () => {
    if (cancelling) return;
    setTarget(null);
    setCancelError("");
  };

  const emptyText = {
    UPCOMING: { title: "No upcoming bookings", text: "Find an event and book your tickets." },
    PAST: { title: "No past bookings", text: "Events you have attended will show up here." },
    CANCELLED: { title: "No cancelled bookings", text: "Bookings you cancel will show up here." },
  }[tab];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <header className="bg-slate-950">
        <div className="mx-auto max-w-5xl px-5 py-10">
          <h1 className="text-3xl font-extrabold text-white">My bookings</h1>
          <p className="mt-2 text-slate-300">View your tickets and manage your bookings.</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8">
        {message && (
          <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            {message}
          </p>
        )}

        {error && (
          <div role="alert" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>
            <button type="button" onClick={fetchBookings} className="font-semibold underline">
              Try again
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Booking groups">
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.key)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                }`}
              >
                {t.label}
                {!loading && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {grouped[t.key].length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 space-y-5">
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : grouped[tab].length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-slate-200">
              <h2 className="text-lg font-semibold text-slate-800">
                {bookings.length === 0 ? "No bookings yet" : emptyText.title}
              </h2>
              <p className="mt-1 text-slate-500">
                {bookings.length === 0 ? "Explore upcoming events and book your tickets." : emptyText.text}
              </p>
              {(bookings.length === 0 || tab === "UPCOMING") && (
                <Link
                  to="/events"
                  className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                  Explore events
                </Link>
              )}
            </div>
          ) : (
            grouped[tab].map((b) => (
              <BookingCard
                key={b.id}
                booking={b}
                group={tab}
                onCancel={(booking) => {
                  setCancelError("");
                  setTarget(booking);
                }}
              />
            ))
          )}
        </div>
      </main>

      {target && (
        <CancelModal
          booking={target}
          busy={cancelling}
          error={cancelError}
          onClose={closeModal}
          onConfirm={handleConfirmCancel}
        />
      )}
    </div>
  );
}

export default MyBookings;