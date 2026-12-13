// // // Save as: src/pages/admin/ManageBookings.jsx
// // import { useEffect, useMemo, useState } from "react";
// // import AdminNavbar from "../../components/AdminNavbar";
// // import { adminGetAllBookings, errorMessage } from "../../services/adminService";
// // import { formatDateTime, formatPrice } from "../../utils/format.js";

// // function ManageBookings() {
// //   const [bookings, setBookings] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [search, setSearch] = useState("");
// //   const [status, setStatus] = useState("ALL");
// //   const [eventId, setEventId] = useState("ALL");

// //   const load = async () => {
// //     setLoading(true);
// //     setError("");
// //     try {
// //       const res = await adminGetAllBookings();
// //       setBookings(res.bookings || []);
// //     } catch (err) {
// //       setError(errorMessage(err, "Failed to load bookings"));
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     load();
// //   }, []);

// //   // Unique events for the filter dropdown
// //   const eventOptions = useMemo(() => {
// //     const map = new Map();
// //     bookings.forEach((b) => b.event && map.set(b.event.id, b.event.name));
// //     return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
// //   }, [bookings]);

// //   const filtered = useMemo(() => {
// //     const q = search.trim().toLowerCase();
// //     return bookings
// //       .filter((b) => status === "ALL" || b.status === status)
// //       .filter((b) => eventId === "ALL" || b.eventId === eventId)
// //       .filter(
// //         (b) =>
// //           !q ||
// //           b.user?.name?.toLowerCase().includes(q) ||
// //           b.user?.email?.toLowerCase().includes(q) ||
// //           b.event?.name?.toLowerCase().includes(q) ||
// //           b.event?.eventCode?.toLowerCase().includes(q)
// //       );
// //   }, [bookings, search, status, eventId]);

// //   const totals = useMemo(() => {
// //     const confirmed = filtered.filter((b) => b.status === "CONFIRMED");
// //     return {
// //       count: filtered.length,
// //       tickets: confirmed.reduce((s, b) => s + b.tickets, 0),
// //       revenue: confirmed.reduce((s, b) => s + Number(b.totalPrice), 0),
// //     };
// //   }, [filtered]);

// //   const selectClass =
// //     "rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

// //   return (
// //     <div className="min-h-screen bg-slate-50">
// //       <AdminNavbar />

// //       <main className="mx-auto max-w-7xl px-5 py-10">
// //         <h1 className="text-3xl font-extrabold text-slate-900">Bookings</h1>
// //         <p className="mt-2 text-slate-500">See every booking, who made it and for which event.</p>

// //         {/* Filters */}
// //         <div className="mt-6 flex flex-col gap-3 lg:flex-row">
// //           <input
// //             type="search"
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //             placeholder="Search by customer, email or event"
// //             aria-label="Search bookings"
// //             className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 lg:max-w-sm"
// //           />
// //           <select value={eventId} onChange={(e) => setEventId(e.target.value)} aria-label="Filter by event" className={selectClass}>
// //             <option value="ALL">All events</option>
// //             {eventOptions.map(([id, name]) => (
// //               <option key={id} value={id}>
// //                 {name}
// //               </option>
// //             ))}
// //           </select>
// //           <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className={selectClass}>
// //             <option value="ALL">All statuses</option>
// //             <option value="CONFIRMED">Confirmed</option>
// //             <option value="CANCELLED">Cancelled</option>
// //           </select>
// //         </div>

// //         {/* Totals for the current filter */}
// //         {!loading && !error && (
// //           <div className="mt-6 grid gap-4 sm:grid-cols-3">
// //             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
// //               <p className="text-sm text-slate-500">Bookings shown</p>
// //               <p className="mt-1 text-2xl font-extrabold text-slate-900">{totals.count}</p>
// //             </div>
// //             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
// //               <p className="text-sm text-slate-500">Confirmed tickets</p>
// //               <p className="mt-1 text-2xl font-extrabold text-slate-900">{totals.tickets}</p>
// //             </div>
// //             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
// //               <p className="text-sm text-slate-500">Revenue (confirmed)</p>
// //               <p className="mt-1 text-2xl font-extrabold text-slate-900">{formatPrice(totals.revenue)}</p>
// //             </div>
// //           </div>
// //         )}

// //         {/* Table */}
// //         <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
// //           {loading ? (
// //             <p className="p-8 text-center text-slate-500">Loading bookings...</p>
// //           ) : error ? (
// //             <div className="p-8 text-center">
// //               <p className="font-semibold text-red-600">{error}</p>
// //               <button onClick={load} className="mt-3 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white">
// //                 Try again
// //               </button>
// //             </div>
// //           ) : filtered.length === 0 ? (
// //             <p className="p-10 text-center font-semibold text-slate-700">
// //               {bookings.length === 0 ? "No bookings yet." : "No bookings match your filters."}
// //             </p>
// //           ) : (
// //             <div className="overflow-x-auto">
// //               <table className="w-full min-w-[820px] text-left text-sm">
// //                 <thead className="bg-slate-50 text-slate-500">
// //                   <tr>
// //                     <th className="px-5 py-3 font-medium">Customer</th>
// //                     <th className="px-5 py-3 font-medium">Event</th>
// //                     <th className="px-5 py-3 font-medium">Tickets</th>
// //                     <th className="px-5 py-3 font-medium">Price each</th>
// //                     <th className="px-5 py-3 font-medium">Total</th>
// //                     <th className="px-5 py-3 font-medium">Booked on</th>
// //                     <th className="px-5 py-3 font-medium">Status</th>
// //                   </tr>
// //                 </thead>
// //                 <tbody className="divide-y divide-slate-100">
// //                   {filtered.map((b) => (
// //                     <tr key={b.id} className="align-top hover:bg-slate-50/60">
// //                       <td className="px-5 py-4">
// //                         <p className="font-semibold text-slate-900">{b.user?.name}</p>
// //                         <p className="text-xs text-slate-500">{b.user?.email}</p>
// //                       </td>
// //                       <td className="px-5 py-4">
// //                         <p className="font-medium text-slate-900">{b.event?.name}</p>
// //                         <p className="text-xs text-slate-500">
// //                           {b.event?.eventCode} · {b.event && formatDateTime(b.event.dateTime)}
// //                         </p>
// //                       </td>
// //                       <td className="px-5 py-4 text-slate-700">{b.tickets}</td>
// //                       <td className="px-5 py-4 text-slate-700">{formatPrice(b.ticketPrice)}</td>
// //                       <td className="px-5 py-4 font-semibold text-slate-900">{formatPrice(b.totalPrice)}</td>
// //                       <td className="px-5 py-4 text-slate-600">{formatDateTime(b.bookedAt)}</td>
// //                       <td className="px-5 py-4">
// //                         <span
// //                           className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
// //                             b.status === "CONFIRMED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
// //                           }`}
// //                         >
// //                           {b.status === "CONFIRMED" ? "Confirmed" : "Cancelled"}
// //                         </span>
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>
// //           )}
// //         </div>
// //       </main>
// //     </div>
// //   );
// // }

// // export default ManageBookings;














// // Save as: src/pages/admin/ManageBookings.jsx
// import { useEffect, useMemo, useState } from "react";
// import AdminNavbar from "../../components/AdminNavbar";
// import { adminGetAllBookings, errorMessage } from "../../services/adminService";
// import { formatDateTime, formatPrice } from "../../utils/format";

// function ManageBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("ALL");
//   const [eventId, setEventId] = useState("ALL");

//   const load = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const res = await adminGetAllBookings();
//       setBookings(res.bookings || []);
//     } catch (err) {
//       setError(errorMessage(err, "Failed to load bookings"));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   // Unique events for the filter dropdown
//   const eventOptions = useMemo(() => {
//     const map = new Map();
//     bookings.forEach((b) => b.event && map.set(b.event.id, b.event.name));
//     return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
//   }, [bookings]);

//   const filtered = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     return bookings
//       .filter((b) => status === "ALL" || b.status === status)
//       .filter((b) => eventId === "ALL" || b.eventId === eventId)
//       .filter(
//         (b) =>
//           !q ||
//           b.user?.name?.toLowerCase().includes(q) ||
//           b.user?.email?.toLowerCase().includes(q) ||
//           b.event?.name?.toLowerCase().includes(q) ||
//           b.event?.eventCode?.toLowerCase().includes(q)
//       );
//   }, [bookings, search, status, eventId]);

//   const totals = useMemo(() => {
//     const confirmed = filtered.filter((b) => b.status === "CONFIRMED");
//     return {
//       count: filtered.length,
//       tickets: confirmed.reduce((s, b) => s + b.tickets, 0),
//       revenue: confirmed.reduce((s, b) => s + Number(b.totalPrice), 0),
//     };
//   }, [filtered]);

//   const selectClass =
//     "rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <AdminNavbar />

//       <main className="mx-auto max-w-7xl px-5 py-10">
//         <h1 className="text-3xl font-extrabold text-slate-900">Bookings</h1>
//         <p className="mt-2 text-slate-500">See every booking, who made it and for which event.</p>

//         {/* Filters */}
//         <div className="mt-6 flex flex-col gap-3 lg:flex-row">
//           <input
//             type="search"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search by customer, email or event"
//             aria-label="Search bookings"
//             className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 lg:max-w-sm"
//           />
//           <select value={eventId} onChange={(e) => setEventId(e.target.value)} aria-label="Filter by event" className={selectClass}>
//             <option value="ALL">All events</option>
//             {eventOptions.map(([id, name]) => (
//               <option key={id} value={id}>
//                 {name}
//               </option>
//             ))}
//           </select>
//           <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className={selectClass}>
//             <option value="ALL">All statuses</option>
//             <option value="CONFIRMED">Confirmed</option>
//             <option value="CANCELLED">Cancelled</option>
//           </select>
//         </div>

//         {/* Totals for the current filter */}
//         {!loading && !error && (
//           <div className="mt-6 grid gap-4 sm:grid-cols-3">
//             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//               <p className="text-sm text-slate-500">Bookings shown</p>
//               <p className="mt-1 text-2xl font-extrabold text-slate-900">{totals.count}</p>
//             </div>
//             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//               <p className="text-sm text-slate-500">Confirmed tickets</p>
//               <p className="mt-1 text-2xl font-extrabold text-slate-900">{totals.tickets}</p>
//             </div>
//             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//               <p className="text-sm text-slate-500">Revenue (confirmed)</p>
//               <p className="mt-1 text-2xl font-extrabold text-slate-900">{formatPrice(totals.revenue)}</p>
//             </div>
//           </div>
//         )}

//         {/* Table */}
//         <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           {loading ? (
//             <p className="p-8 text-center text-slate-500">Loading bookings...</p>
//           ) : error ? (
//             <div className="p-8 text-center">
//               <p className="font-semibold text-red-600">{error}</p>
//               <button onClick={load} className="mt-3 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white">
//                 Try again
//               </button>
//             </div>
//           ) : filtered.length === 0 ? (
//             <p className="p-10 text-center font-semibold text-slate-700">
//               {bookings.length === 0 ? "No bookings yet." : "No bookings match your filters."}
//             </p>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[820px] text-left text-sm">
//                 <thead className="bg-slate-50 text-slate-500">
//                   <tr>
//                     <th className="px-5 py-3 font-medium">Customer</th>
//                     <th className="px-5 py-3 font-medium">Event</th>
//                     <th className="px-5 py-3 font-medium">Tickets</th>
//                     <th className="px-5 py-3 font-medium">Price each</th>
//                     <th className="px-5 py-3 font-medium">Total</th>
//                     <th className="px-5 py-3 font-medium">Booked on</th>
//                     <th className="px-5 py-3 font-medium">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {filtered.map((b) => (
//                     <tr key={b.id} className="align-top hover:bg-slate-50/60">
//                       <td className="px-5 py-4">
//                         <p className="font-semibold text-slate-900">{b.user?.name}</p>
//                         <p className="text-xs text-slate-500">{b.user?.email}</p>
//                       </td>
//                       <td className="px-5 py-4">
//                         <p className="font-medium text-slate-900">{b.event?.name}</p>
//                         <p className="text-xs text-slate-500">
//                           {b.event?.eventCode} · {b.event && formatDateTime(b.event.dateTime)}
//                         </p>
//                       </td>
//                       <td className="px-5 py-4 text-slate-700">{b.tickets}</td>
//                       <td className="px-5 py-4 text-slate-700">{formatPrice(b.ticketPrice)}</td>
//                       <td className="px-5 py-4 font-semibold text-slate-900">{formatPrice(b.totalPrice)}</td>
//                       <td className="px-5 py-4 text-slate-600">{formatDateTime(b.bookedAt)}</td>
//                       <td className="px-5 py-4">
//                         <span
//                           className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
//                             b.status === "CONFIRMED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
//                           }`}
//                         >
//                           {b.status === "CONFIRMED" ? "Confirmed" : b.cancellationReason ? "Event cancelled" : "Cancelled"}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }

// export default ManageBookings;









// Save as: src/pages/admin/ManageBookings.jsx
import { useEffect, useMemo, useState } from "react";
import AdminNavbar from "../../components/AdminNavbar";
import { adminGetAllBookings, errorMessage } from "../../services/adminService";
import { formatDateTime, formatPrice } from "../../utils/format";

const inputClass =
  "rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

function StatusBadge({ booking }) {
  const confirmed = booking.status === "CONFIRMED";
  const byOrganiser = !confirmed && Boolean(booking.cancellationReason);

  return (
    <div>
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
          confirmed ? "bg-emerald-100 text-emerald-700" : byOrganiser ? "bg-red-100 text-red-700" : "bg-slate-200 text-slate-600"
        }`}
      >
        {confirmed ? "Confirmed" : byOrganiser ? "Event cancelled" : "Cancelled"}
      </span>
      {byOrganiser && (
        <p className="mt-1.5 max-w-[14rem] text-xs text-slate-500" title={booking.cancellationReason}>
          Reason: <span className="line-clamp-2">{booking.cancellationReason}</span>
        </p>
      )}
    </div>
  );
}

// Turns the filtered rows into a CSV file download
const exportCsv = (rows) => {
  const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = ["Customer", "Email", "Event", "Event code", "Event date", "Tickets", "Price each", "Total", "Booked on", "Status", "Cancellation reason"];
  const lines = rows.map((b) =>
    [
      b.user?.name,
      b.user?.email,
      b.event?.name,
      b.event?.eventCode,
      b.event ? formatDateTime(b.event.dateTime) : "",
      b.tickets,
      Number(b.ticketPrice),
      Number(b.totalPrice),
      formatDateTime(b.bookedAt),
      b.status,
      b.cancellationReason || "",
    ]
      .map(escape)
      .join(",")
  );

  const blob = new Blob([[header.map(escape).join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `bookings-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [eventId, setEventId] = useState("ALL");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await adminGetAllBookings();
      setBookings(res.bookings || []);
    } catch (err) {
      setError(errorMessage(err, "Failed to load bookings"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const eventOptions = useMemo(() => {
    const map = new Map();
    bookings.forEach((b) => b.event && map.set(b.event.id, b.event.name));
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [bookings]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings
      .filter((b) => status === "ALL" || b.status === status)
      .filter((b) => eventId === "ALL" || b.eventId === eventId)
      .filter(
        (b) =>
          !q ||
          b.user?.name?.toLowerCase().includes(q) ||
          b.user?.email?.toLowerCase().includes(q) ||
          b.event?.name?.toLowerCase().includes(q) ||
          b.event?.eventCode?.toLowerCase().includes(q)
      );
  }, [bookings, search, status, eventId]);

  const totals = useMemo(() => {
    const confirmed = filtered.filter((b) => b.status === "CONFIRMED");
    return {
      count: filtered.length,
      tickets: confirmed.reduce((s, b) => s + b.tickets, 0),
      revenue: confirmed.reduce((s, b) => s + Number(b.totalPrice), 0),
      cancelled: filtered.length - confirmed.length,
    };
  }, [filtered]);

  const cards = [
    { title: "Bookings shown", value: totals.count, note: "Matching your filters" },
    { title: "Confirmed tickets", value: totals.tickets, note: "Tickets still active" },
    { title: "Revenue", value: formatPrice(totals.revenue), note: "From confirmed bookings" },
    { title: "Cancelled", value: totals.cancelled, note: "Cancelled bookings" },
  ];

  const hasFilters = search || status !== "ALL" || eventId !== "ALL";

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar />

      <main className="mx-auto max-w-7xl px-5 py-10">
        {/* Header: same structure as the dashboard and Manage Events */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Manage bookings</h1>
            <p className="mt-2 text-slate-500">See every booking, who made it and for which event.</p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={load}
              disabled={loading}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>
            <button
              type="button"
              onClick={() => exportCsv(filtered)}
              disabled={loading || filtered.length === 0}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Export CSV
            </button>
          </div>
        </div>

        {/* Stat cards: same style as the dashboard */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">{c.title}</p>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {loading ? <span className="inline-block h-8 w-20 animate-pulse rounded bg-slate-200" /> : c.value}
              </p>
              <p className="mt-2 text-sm text-slate-400">{c.note}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer, email or event"
            aria-label="Search bookings"
            className={`${inputClass} w-full lg:max-w-sm`}
          />
          <select value={eventId} onChange={(e) => setEventId(e.target.value)} aria-label="Filter by event" className={inputClass}>
            <option value="ALL">All events</option>
            {eventOptions.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className={inputClass}>
            <option value="ALL">All statuses</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatus("ALL");
                setEventId("ALL");
              }}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Table: same card style as Manage Events */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {loading ? (
            <p className="p-8 text-center text-slate-500">Loading bookings...</p>
          ) : error ? (
            <div className="p-8 text-center">
              <p className="font-semibold text-red-600">{error}</p>
              <button onClick={load} className="mt-3 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
                Try again
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <p className="p-10 text-center font-semibold text-slate-700">
              {bookings.length === 0 ? "No bookings yet." : "No bookings match your filters."}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Customer</th>
                    <th className="px-5 py-3 font-medium">Event</th>
                    <th className="px-5 py-3 font-medium">Tickets</th>
                    <th className="px-5 py-3 font-medium">Price each</th>
                    <th className="px-5 py-3 font-medium">Total</th>
                    <th className="px-5 py-3 font-medium">Booked on</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((b) => (
                    <tr key={b.id} className="align-top hover:bg-slate-50/60">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">{b.user?.name}</p>
                        <p className="text-xs text-slate-500">{b.user?.email}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">{b.event?.name}</p>
                        <p className="text-xs text-slate-500">
                          {b.event?.eventCode} · {b.event && formatDateTime(b.event.dateTime)}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-slate-700">{b.tickets}</td>
                      <td className="px-5 py-4 text-slate-700">{formatPrice(b.ticketPrice)}</td>
                      <td className="px-5 py-4 font-semibold text-slate-900">{formatPrice(b.totalPrice)}</td>
                      <td className="px-5 py-4 text-slate-600">{formatDateTime(b.bookedAt)}</td>
                      <td className="px-5 py-4">
                        <StatusBadge booking={b} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default ManageBookings;