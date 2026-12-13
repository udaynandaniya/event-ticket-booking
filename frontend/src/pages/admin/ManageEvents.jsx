// // Save as: src/pages/admin/ManageEvents.jsx
// import { useEffect, useMemo, useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import AdminNavbar from "../../components/AdminNavbar";
// import { categoryKeys, categoryMeta, getCategory } from "../../utils/eventCategories";
// import { formatDateTime, formatPrice, toInputValue } from "../../utils/format.js";
// import {
//   adminAddSeats,
//   adminCreateEvent,
//   adminDeleteEvent,
//   adminGetEventBookings,
//   adminGetEvents,
//   adminUpdateEvent,
//   errorMessage,
// } from "../../services/adminService";

// /* ---------- small shared pieces ---------- */

// function Modal({ title, subtitle, onClose, wide = false, children }) {
//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [onClose]);

//   return (
//     <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-5">
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-label={title}
//         className={`max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl ${
//           wide ? "max-w-3xl" : "max-w-xl"
//         }`}
//       >
//         <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-6 py-4">
//           <div>
//             <h2 className="text-lg font-bold text-slate-900">{title}</h2>
//             {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
//           </div>
//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close"
//             className="rounded-lg p-1.5 text-2xl leading-none text-slate-500 hover:bg-slate-100"
//           >
//             ×
//           </button>
//         </div>
//         <div className="p-6">{children}</div>
//       </div>
//     </div>
//   );
// }

// function ErrorBanner({ message }) {
//   if (!message) return null;
//   return (
//     <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
//       {message}
//     </div>
//   );
// }

// const inputClass =
//   "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

// function Field({ label, hint, children }) {
//   return (
//     <label className="block text-sm font-medium text-slate-700">
//       {label}
//       {children}
//       {hint && <span className="mt-1 block text-xs font-normal text-slate-400">{hint}</span>}
//     </label>
//   );
// }

// /* ---------- create / edit form ---------- */

// function EventFormModal({ event, onClose, onSaved }) {
//   const isEdit = Boolean(event);

//   const [form, setForm] = useState({
//     eventCode: event?.eventCode || "",
//     name: event?.name || "",
//     venue: event?.venue || "",
//     category: event?.category || "CONCERT",
//     dateTime: event ? toInputValue(event.dateTime) : "",
//     endTime: event ? toInputValue(event.endTime) : "",
//     ticketPrice: event ? String(Number(event.ticketPrice)) : "",
//     seatsAvailable: event ? String(event.seatsAvailable) : "",
//   });
//   const [error, setError] = useState("");
//   const [saving, setSaving] = useState(false);

//   const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

//   const validate = () => {
//     if (!form.eventCode.trim() || !form.name.trim() || !form.venue.trim()) {
//       return "Event code, name and venue are required.";
//     }
//     if (!form.dateTime || !form.endTime) return "Start and end date and time are required.";
//     if (new Date(form.endTime) <= new Date(form.dateTime)) return "End time must be after the start time.";

//     const price = Number(form.ticketPrice);
//     if (form.ticketPrice === "" || !Number.isFinite(price) || price < 0) {
//       return "Ticket price must be 0 or more.";
//     }

//     const seats = Number(form.seatsAvailable);
//     if (form.seatsAvailable === "" || !Number.isInteger(seats) || seats < (isEdit ? 0 : 1)) {
//       return isEdit ? "Seats must be a whole number, 0 or more." : "Seats must be a whole number of at least 1.";
//     }
//     return "";
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const problem = validate();
//     if (problem) return setError(problem);

//     const payload = {
//       eventCode: form.eventCode.trim(),
//       name: form.name.trim(),
//       venue: form.venue.trim(),
//       category: form.category,
//       dateTime: new Date(form.dateTime).toISOString(),
//       endTime: new Date(form.endTime).toISOString(),
//       ticketPrice: Number(form.ticketPrice),
//       seatsAvailable: Number(form.seatsAvailable),
//     };

//     setSaving(true);
//     setError("");
//     try {
//       const res = isEdit ? await adminUpdateEvent(event.id, payload) : await adminCreateEvent(payload);
//       onSaved(res.event, isEdit);
//     } catch (err) {
//       setError(errorMessage(err, "Could not save the event"));
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <Modal
//       title={isEdit ? "Edit event" : "Add new event"}
//       subtitle={isEdit ? event.name : "Fill in the details below."}
//       onClose={onClose}
//     >
//       <form onSubmit={handleSubmit} noValidate>
//         <ErrorBanner message={error} />

//         <div className="grid gap-4 sm:grid-cols-2">
//           <Field label="Event code" hint="Must be unique, e.g. CON-2027-01">
//             <input className={inputClass} value={form.eventCode} onChange={set("eventCode")} />
//           </Field>
//           <Field label="Category">
//             <select className={inputClass} value={form.category} onChange={set("category")}>
//               {categoryKeys.map((k) => (
//                 <option key={k} value={k}>
//                   {categoryMeta[k].label}
//                 </option>
//               ))}
//             </select>
//           </Field>

//           <div className="sm:col-span-2">
//             <Field label="Event name">
//               <input className={inputClass} value={form.name} onChange={set("name")} />
//             </Field>
//           </div>
//           <div className="sm:col-span-2">
//             <Field label="Venue">
//               <input className={inputClass} value={form.venue} onChange={set("venue")} />
//             </Field>
//           </div>

//           <Field label="Starts">
//             <input type="datetime-local" className={inputClass} value={form.dateTime} onChange={set("dateTime")} />
//           </Field>
//           <Field label="Ends">
//             <input type="datetime-local" className={inputClass} value={form.endTime} onChange={set("endTime")} />
//           </Field>

//           <Field label="Ticket price (₹)" hint="Use 0 for a free event">
//             <input type="number" min="0" step="0.01" className={inputClass} value={form.ticketPrice} onChange={set("ticketPrice")} />
//           </Field>
//           <Field
//             label={isEdit ? "Seats available" : "Total seats"}
//             hint={isEdit ? "To add more seats, use the Add seats button." : undefined}
//           >
//             <input type="number" min={isEdit ? 0 : 1} step="1" className={inputClass} value={form.seatsAvailable} onChange={set("seatsAvailable")} />
//           </Field>
//         </div>

//         <div className="mt-6 flex justify-end gap-3">
//           <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
//             Cancel
//           </button>
//           <button type="submit" disabled={saving} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
//             {saving ? "Saving..." : isEdit ? "Save changes" : "Create event"}
//           </button>
//         </div>
//       </form>
//     </Modal>
//   );
// }

// /* ---------- delete ---------- */

// function DeleteModal({ event, onClose, onDeleted }) {
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");

//   const confirm = async () => {
//     setBusy(true);
//     setError("");
//     try {
//       await adminDeleteEvent(event.id);
//       onDeleted(event);
//     } catch (err) {
//       setError(errorMessage(err, "Could not delete the event"));
//     } finally {
//       setBusy(false);
//     }
//   };

//   return (
//     <Modal title="Delete event" onClose={onClose}>
//       <ErrorBanner message={error} />
//       <p className="text-slate-600">
//         Delete <span className="font-semibold text-slate-900">{event.name}</span>? This cannot be undone.
//       </p>
//       <p className="mt-2 text-sm text-slate-500">
//         An event that already has bookings cannot be deleted.
//       </p>
//       <div className="mt-6 flex justify-end gap-3">
//         <button onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
//           Keep event
//         </button>
//         <button onClick={confirm} disabled={busy} className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60">
//           {busy ? "Deleting..." : "Delete event"}
//         </button>
//       </div>
//     </Modal>
//   );
// }

// /* ---------- add seats ---------- */

// function AddSeatsModal({ event, onClose, onAdded }) {
//   const [seats, setSeats] = useState("");
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");

//   const submit = async (e) => {
//     e.preventDefault();
//     const n = Number(seats);
//     if (!Number.isInteger(n) || n < 1) return setError("Enter a whole number of at least 1.");

//     setBusy(true);
//     setError("");
//     try {
//       const res = await adminAddSeats(event.id, n);
//       onAdded(res.event, n);
//     } catch (err) {
//       setError(errorMessage(err, "Could not add seats"));
//     } finally {
//       setBusy(false);
//     }
//   };

//   const preview = Number.isInteger(Number(seats)) && Number(seats) > 0 ? event.seatsAvailable + Number(seats) : null;

//   return (
//     <Modal title="Add seats" subtitle={event.name} onClose={onClose}>
//       <form onSubmit={submit} noValidate>
//         <ErrorBanner message={error} />
//         <p className="mb-4 text-sm text-slate-600">
//           Currently <span className="font-semibold text-slate-900">{event.seatsAvailable}</span> seats available.
//         </p>
//         <Field label="Seats to add" hint={preview ? `New total: ${preview} seats available` : undefined}>
//           <input type="number" min="1" step="1" autoFocus className={inputClass} value={seats} onChange={(e) => setSeats(e.target.value)} />
//         </Field>
//         <div className="mt-6 flex justify-end gap-3">
//           <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
//             Cancel
//           </button>
//           <button type="submit" disabled={busy} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
//             {busy ? "Adding..." : "Add seats"}
//           </button>
//         </div>
//       </form>
//     </Modal>
//   );
// }

// /* ---------- who booked this event ---------- */

// function EventBookingsModal({ event, onClose }) {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await adminGetEventBookings(event.id);
//         setBookings(res.bookings || []);
//       } catch (err) {
//         setError(errorMessage(err, "Could not load bookings"));
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [event.id]);

//   const summary = useMemo(() => {
//     const confirmed = bookings.filter((b) => b.status === "CONFIRMED");
//     return {
//       attendees: confirmed.reduce((s, b) => s + b.tickets, 0),
//       revenue: confirmed.reduce((s, b) => s + Number(b.totalPrice), 0),
//       cancelled: bookings.length - confirmed.length,
//     };
//   }, [bookings]);

//   return (
//     <Modal title="Bookings for this event" subtitle={event.name} onClose={onClose} wide>
//       <ErrorBanner message={error} />

//       {loading ? (
//         <p className="text-sm text-slate-500">Loading bookings...</p>
//       ) : (
//         <>
//           <div className="grid grid-cols-3 gap-3">
//             <div className="rounded-xl bg-slate-50 p-4">
//               <p className="text-xs text-slate-500">Tickets sold</p>
//               <p className="mt-1 text-2xl font-extrabold text-slate-900">{summary.attendees}</p>
//             </div>
//             <div className="rounded-xl bg-slate-50 p-4">
//               <p className="text-xs text-slate-500">Revenue</p>
//               <p className="mt-1 text-2xl font-extrabold text-slate-900">{formatPrice(summary.revenue)}</p>
//             </div>
//             <div className="rounded-xl bg-slate-50 p-4">
//               <p className="text-xs text-slate-500">Cancelled</p>
//               <p className="mt-1 text-2xl font-extrabold text-slate-900">{summary.cancelled}</p>
//             </div>
//           </div>

//           {bookings.length === 0 ? (
//             <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
//               Nobody has booked this event yet.
//             </p>
//           ) : (
//             <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
//               <table className="w-full min-w-[560px] text-left text-sm">
//                 <thead className="bg-slate-50 text-slate-500">
//                   <tr>
//                     <th className="px-4 py-3 font-medium">Customer</th>
//                     <th className="px-4 py-3 font-medium">Tickets</th>
//                     <th className="px-4 py-3 font-medium">Total</th>
//                     <th className="px-4 py-3 font-medium">Booked on</th>
//                     <th className="px-4 py-3 font-medium">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {bookings.map((b) => (
//                     <tr key={b.id}>
//                       <td className="px-4 py-3">
//                         <p className="font-semibold text-slate-900">{b.user?.name}</p>
//                         <p className="text-xs text-slate-500">{b.user?.email}</p>
//                       </td>
//                       <td className="px-4 py-3 text-slate-700">{b.tickets}</td>
//                       <td className="px-4 py-3 font-semibold text-slate-900">{formatPrice(b.totalPrice)}</td>
//                       <td className="px-4 py-3 text-slate-600">{formatDateTime(b.bookedAt)}</td>
//                       <td className="px-4 py-3">
//                         <span
//                           className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
//                             b.status === "CONFIRMED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
//                           }`}
//                         >
//                           {b.status === "CONFIRMED" ? "Confirmed" : "Cancelled"}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </>
//       )}
//     </Modal>
//   );
// }

// /* ---------- page ---------- */

// function ManageEvents() {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [categoryFilter, setCategoryFilter] = useState("ALL");
//   const [modal, setModal] = useState(null); // { type, event }
//   const [toast, setToast] = useState("");
//   const [searchParams, setSearchParams] = useSearchParams();

//   const showToast = (msg) => {
//     setToast(msg);
//     setTimeout(() => setToast(""), 3500);
//   };

//   const load = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const res = await adminGetEvents();
//       setEvents(res.events || []);
//     } catch (err) {
//       setError(errorMessage(err, "Failed to load events"));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   // Dashboard "Add new event" button links here with ?new=1
//   useEffect(() => {
//     if (searchParams.get("new") === "1") {
//       setModal({ type: "form", event: null });
//       setSearchParams({}, { replace: true });
//     }
//   }, [searchParams, setSearchParams]);

//   const close = () => setModal(null);

//   const replaceEvent = (updated) =>
//     setEvents((list) => list.map((e) => (e.id === updated.id ? updated : e)));

//   const filtered = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     return events
//       .filter((e) => categoryFilter === "ALL" || e.category === categoryFilter)
//       .filter(
//         (e) =>
//           !q ||
//           e.name.toLowerCase().includes(q) ||
//           e.venue.toLowerCase().includes(q) ||
//           e.eventCode.toLowerCase().includes(q)
//       )
//       .sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));
//   }, [events, search, categoryFilter]);

//   const actionBtn =
//     "rounded-md px-2.5 py-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-300";

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <AdminNavbar />

//       <main className="mx-auto max-w-7xl px-5 py-10">
//         <div className="flex flex-wrap items-end justify-between gap-4">
//           <div>
//             <h1 className="text-3xl font-extrabold text-slate-900">Manage events</h1>
//             <p className="mt-2 text-slate-500">Create, edit and delete events, add seats and see who booked.</p>
//           </div>
//           <button
//             onClick={() => setModal({ type: "form", event: null })}
//             className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
//           >
//             Add new event
//           </button>
//         </div>

//         {/* Filters */}
//         <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//           <input
//             type="search"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search by name, venue or code"
//             aria-label="Search events"
//             className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:max-w-sm"
//           />
//           <select
//             value={categoryFilter}
//             onChange={(e) => setCategoryFilter(e.target.value)}
//             aria-label="Filter by category"
//             className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
//           >
//             <option value="ALL">All categories</option>
//             {categoryKeys.map((k) => (
//               <option key={k} value={k}>
//                 {categoryMeta[k].label}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* List */}
//         <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           {loading ? (
//             <p className="p-8 text-center text-slate-500">Loading events...</p>
//           ) : error ? (
//             <div className="p-8 text-center">
//               <p className="font-semibold text-red-600">{error}</p>
//               <button onClick={load} className="mt-3 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white">
//                 Try again
//               </button>
//             </div>
//           ) : filtered.length === 0 ? (
//             <div className="p-10 text-center">
//               <p className="font-semibold text-slate-800">
//                 {events.length === 0 ? "No events yet." : "No events match your filters."}
//               </p>
//               {events.length === 0 && (
//                 <button
//                   onClick={() => setModal({ type: "form", event: null })}
//                   className="mt-3 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
//                 >
//                   Create your first event
//                 </button>
//               )}
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[900px] text-left text-sm">
//                 <thead className="bg-slate-50 text-slate-500">
//                   <tr>
//                     <th className="px-5 py-3 font-medium">Event</th>
//                     <th className="px-5 py-3 font-medium">Date and time</th>
//                     <th className="px-5 py-3 font-medium">Venue</th>
//                     <th className="px-5 py-3 font-medium">Price</th>
//                     <th className="px-5 py-3 font-medium">Seats left</th>
//                     <th className="px-5 py-3 text-right font-medium">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {filtered.map((e) => {
//                     const meta = getCategory(e.category);
//                     const ended = new Date(e.dateTime) <= new Date();
//                     return (
//                       <tr key={e.id} className="align-top hover:bg-slate-50/60">
//                         <td className="px-5 py-4">
//                           <p className="font-semibold text-slate-900">{e.name}</p>
//                           <div className="mt-1 flex items-center gap-2">
//                             <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${meta.badge}`}>{meta.label}</span>
//                             <span className="text-xs text-slate-400">{e.eventCode}</span>
//                           </div>
//                         </td>
//                         <td className="px-5 py-4 text-slate-600">
//                           {formatDateTime(e.dateTime)}
//                           {ended && <span className="ml-2 rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-600">Started</span>}
//                         </td>
//                         <td className="px-5 py-4 text-slate-600">{e.venue}</td>
//                         <td className="px-5 py-4 font-semibold text-slate-900">{formatPrice(e.ticketPrice)}</td>
//                         <td className="px-5 py-4">
//                           <span
//                             className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
//                               e.seatsAvailable === 0
//                                 ? "bg-red-100 text-red-700"
//                                 : e.seatsAvailable <= 20
//                                 ? "bg-amber-100 text-amber-700"
//                                 : "bg-emerald-100 text-emerald-700"
//                             }`}
//                           >
//                             {e.seatsAvailable === 0 ? "Sold out" : e.seatsAvailable}
//                           </span>
//                         </td>
//                         <td className="px-5 py-4">
//                           <div className="flex flex-wrap justify-end gap-1.5">
//                             <button onClick={() => setModal({ type: "bookings", event: e })} className={`${actionBtn} bg-slate-100 text-slate-700 hover:bg-slate-200`}>
//                               Bookings
//                             </button>
//                             <button onClick={() => setModal({ type: "seats", event: e })} className={`${actionBtn} bg-emerald-50 text-emerald-700 hover:bg-emerald-100`}>
//                               Add seats
//                             </button>
//                             <button onClick={() => setModal({ type: "form", event: e })} className={`${actionBtn} bg-indigo-50 text-indigo-700 hover:bg-indigo-100`}>
//                               Edit
//                             </button>
//                             <button onClick={() => setModal({ type: "delete", event: e })} className={`${actionBtn} bg-red-50 text-red-700 hover:bg-red-100`}>
//                               Delete
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </main>

//       {/* Modals */}
//       {modal?.type === "form" && (
//         <EventFormModal
//           event={modal.event}
//           onClose={close}
//           onSaved={(saved, wasEdit) => {
//             if (wasEdit) replaceEvent(saved);
//             else setEvents((list) => [saved, ...list]);
//             showToast(wasEdit ? "Event updated" : "Event created");
//             close();
//           }}
//         />
//       )}
//       {modal?.type === "delete" && (
//         <DeleteModal
//           event={modal.event}
//           onClose={close}
//           onDeleted={(deleted) => {
//             setEvents((list) => list.filter((e) => e.id !== deleted.id));
//             showToast("Event deleted");
//             close();
//           }}
//         />
//       )}
//       {modal?.type === "seats" && (
//         <AddSeatsModal
//           event={modal.event}
//           onClose={close}
//           onAdded={(updated, n) => {
//             replaceEvent(updated);
//             showToast(`${n} seats added`);
//             close();
//           }}
//         />
//       )}
//       {modal?.type === "bookings" && <EventBookingsModal event={modal.event} onClose={close} />}

//       {toast && (
//         <div role="status" className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xl">
//           {toast}
//         </div>
//       )}
//     </div>
//   );
// }

// export default ManageEvents;













// Save as: src/pages/admin/ManageEvents.jsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";
import { categoryKeys, categoryMeta, getCategory } from "../../utils/eventCategories";
import { formatDateTime, formatPrice, toInputValue } from "../../utils/format";
import {
  adminAddSeats,
  adminCreateEvent,
  adminDeleteEvent,
  adminGetEventBookings,
  adminGetEvents,
  adminUpdateEvent,
  errorMessage,
} from "../../services/adminService";

/* ---------- small shared pieces ---------- */

function Modal({ title, subtitle, onClose, wide = false, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl ${
          wide ? "max-w-3xl" : "max-w-xl"
        }`}
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{title}</h2>
            {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-2xl leading-none text-slate-500 hover:bg-slate-100"
          >
            ×
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      {message}
    </div>
  );
}

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

function Field({ label, hint, children }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      {children}
      {hint && <span className="mt-1 block text-xs font-normal text-slate-400">{hint}</span>}
    </label>
  );
}

/* ---------- create / edit form ---------- */

function EventFormModal({ event, onClose, onSaved }) {
  const isEdit = Boolean(event);

  const [form, setForm] = useState({
    eventCode: event?.eventCode || "",
    name: event?.name || "",
    venue: event?.venue || "",
    category: event?.category || "CONCERT",
    dateTime: event ? toInputValue(event.dateTime) : "",
    endTime: event ? toInputValue(event.endTime) : "",
    ticketPrice: event ? String(Number(event.ticketPrice)) : "",
    seatsAvailable: event ? String(event.seatsAvailable) : "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    if (!form.eventCode.trim() || !form.name.trim() || !form.venue.trim()) {
      return "Event code, name and venue are required.";
    }
    if (!form.dateTime || !form.endTime) return "Start and end date and time are required.";
    if (new Date(form.endTime) <= new Date(form.dateTime)) return "End time must be after the start time.";

    const price = Number(form.ticketPrice);
    if (form.ticketPrice === "" || !Number.isFinite(price) || price < 0) {
      return "Ticket price must be 0 or more.";
    }

    const seats = Number(form.seatsAvailable);
    if (form.seatsAvailable === "" || !Number.isInteger(seats) || seats < (isEdit ? 0 : 1)) {
      return isEdit ? "Seats must be a whole number, 0 or more." : "Seats must be a whole number of at least 1.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const problem = validate();
    if (problem) return setError(problem);

    const payload = {
      eventCode: form.eventCode.trim(),
      name: form.name.trim(),
      venue: form.venue.trim(),
      category: form.category,
      dateTime: new Date(form.dateTime).toISOString(),
      endTime: new Date(form.endTime).toISOString(),
      ticketPrice: Number(form.ticketPrice),
      seatsAvailable: Number(form.seatsAvailable),
    };

    setSaving(true);
    setError("");
    try {
      const res = isEdit ? await adminUpdateEvent(event.id, payload) : await adminCreateEvent(payload);
      onSaved(res.event, isEdit);
    } catch (err) {
      setError(errorMessage(err, "Could not save the event"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={isEdit ? "Edit event" : "Add new event"}
      subtitle={isEdit ? event.name : "Fill in the details below."}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate>
        <ErrorBanner message={error} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Event code" hint="Must be unique, e.g. CON-2027-01">
            <input className={inputClass} value={form.eventCode} onChange={set("eventCode")} />
          </Field>
          <Field label="Category">
            <select className={inputClass} value={form.category} onChange={set("category")}>
              {categoryKeys.map((k) => (
                <option key={k} value={k}>
                  {categoryMeta[k].label}
                </option>
              ))}
            </select>
          </Field>

          <div className="sm:col-span-2">
            <Field label="Event name">
              <input className={inputClass} value={form.name} onChange={set("name")} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Venue">
              <input className={inputClass} value={form.venue} onChange={set("venue")} />
            </Field>
          </div>

          <Field label="Starts">
            <input type="datetime-local" className={inputClass} value={form.dateTime} onChange={set("dateTime")} />
          </Field>
          <Field label="Ends">
            <input type="datetime-local" className={inputClass} value={form.endTime} onChange={set("endTime")} />
          </Field>

          <Field label="Ticket price (₹)" hint="Use 0 for a free event">
            <input type="number" min="0" step="0.01" className={inputClass} value={form.ticketPrice} onChange={set("ticketPrice")} />
          </Field>
          <Field
            label={isEdit ? "Seats available" : "Total seats"}
            hint={isEdit ? "To add more seats, use the Add seats button." : undefined}
          >
            <input type="number" min={isEdit ? 0 : 1} step="1" className={inputClass} value={form.seatsAvailable} onChange={set("seatsAvailable")} />
          </Field>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
            {saving ? "Saving..." : isEdit ? "Save changes" : "Create event"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* ---------- delete (reason required) ---------- */

const MIN_REASON = 10;
const MAX_REASON = 500;

function DeleteModal({ event, onClose, onDeleted }) {
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [impact, setImpact] = useState({ loading: true, failed: false, bookings: 0, tickets: 0 });

  // Find out how many customers this will affect
  useEffect(() => {
    (async () => {
      try {
        const res = await adminGetEventBookings(event.id);
        const confirmed = (res.bookings || []).filter((b) => b.status === "CONFIRMED");
        setImpact({
          loading: false,
          failed: false,
          bookings: confirmed.length,
          tickets: confirmed.reduce((s, b) => s + b.tickets, 0),
        });
      } catch {
        setImpact({ loading: false, failed: true, bookings: 0, tickets: 0 });
      }
    })();
  }, [event.id]);

  const trimmed = reason.trim();
  const valid = trimmed.length >= MIN_REASON;

  const confirm = async (e) => {
    e.preventDefault();
    if (!valid) return setError(`Please write a reason of at least ${MIN_REASON} characters.`);

    setBusy(true);
    setError("");
    try {
      const res = await adminDeleteEvent(event.id, trimmed);
      onDeleted(event, res.message);
    } catch (err) {
      setError(errorMessage(err, "Could not delete the event"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title="Delete event" subtitle={event.name} onClose={onClose}>
      <form onSubmit={confirm} noValidate>
        <ErrorBanner message={error} />

        {/* Impact */}
        {impact.loading ? (
          <p className="mb-4 text-sm text-slate-500">Checking bookings...</p>
        ) : impact.failed ? (
          <p className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Could not check how many bookings this event has. Any confirmed bookings will still be cancelled.
          </p>
        ) : impact.bookings > 0 ? (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <p className="font-semibold">
              {impact.bookings} confirmed {impact.bookings === 1 ? "booking" : "bookings"} ({impact.tickets}{" "}
              {impact.tickets === 1 ? "ticket" : "tickets"}) will be cancelled.
            </p>
            <p className="mt-1">Each customer will see your reason in their My Bookings page.</p>
          </div>
        ) : (
          <p className="mb-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-600">
            This event has no confirmed bookings, so no customers will be affected.
          </p>
        )}

        <Field label="Reason for deleting this event" hint="Required. Customers who booked will see this message.">
          <textarea
            rows={4}
            maxLength={MAX_REASON}
            autoFocus
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="For example: The venue is no longer available. Your booking has been cancelled."
            className={inputClass}
          />
        </Field>
        <p className={`mt-1 text-right text-xs ${valid ? "text-slate-400" : "text-amber-600"}`}>
          {trimmed.length}/{MAX_REASON}
          {!valid && ` (at least ${MIN_REASON})`}
        </p>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Keep event
          </button>
          <button
            type="submit"
            disabled={busy || !valid}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "Deleting..." : "Delete event"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* ---------- add seats ---------- */

function AddSeatsModal({ event, onClose, onAdded }) {
  const [seats, setSeats] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const n = Number(seats);
    if (!Number.isInteger(n) || n < 1) return setError("Enter a whole number of at least 1.");

    setBusy(true);
    setError("");
    try {
      const res = await adminAddSeats(event.id, n);
      onAdded(res.event, n);
    } catch (err) {
      setError(errorMessage(err, "Could not add seats"));
    } finally {
      setBusy(false);
    }
  };

  const preview = Number.isInteger(Number(seats)) && Number(seats) > 0 ? event.seatsAvailable + Number(seats) : null;

  return (
    <Modal title="Add seats" subtitle={event.name} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <ErrorBanner message={error} />
        <p className="mb-4 text-sm text-slate-600">
          Currently <span className="font-semibold text-slate-900">{event.seatsAvailable}</span> seats available.
        </p>
        <Field label="Seats to add" hint={preview ? `New total: ${preview} seats available` : undefined}>
          <input type="number" min="1" step="1" autoFocus className={inputClass} value={seats} onChange={(e) => setSeats(e.target.value)} />
        </Field>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" disabled={busy} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
            {busy ? "Adding..." : "Add seats"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* ---------- who booked this event ---------- */

function EventBookingsModal({ event, onClose }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await adminGetEventBookings(event.id);
        setBookings(res.bookings || []);
      } catch (err) {
        setError(errorMessage(err, "Could not load bookings"));
      } finally {
        setLoading(false);
      }
    })();
  }, [event.id]);

  const summary = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === "CONFIRMED");
    return {
      attendees: confirmed.reduce((s, b) => s + b.tickets, 0),
      revenue: confirmed.reduce((s, b) => s + Number(b.totalPrice), 0),
      cancelled: bookings.length - confirmed.length,
    };
  }, [bookings]);

  return (
    <Modal title="Bookings for this event" subtitle={event.name} onClose={onClose} wide>
      <ErrorBanner message={error} />

      {loading ? (
        <p className="text-sm text-slate-500">Loading bookings...</p>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Tickets sold</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">{summary.attendees}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Revenue</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">{formatPrice(summary.revenue)}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Cancelled</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">{summary.cancelled}</p>
            </div>
          </div>

          {bookings.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              Nobody has booked this event yet.
            </p>
          ) : (
            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Customer</th>
                    <th className="px-4 py-3 font-medium">Tickets</th>
                    <th className="px-4 py-3 font-medium">Total</th>
                    <th className="px-4 py-3 font-medium">Booked on</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900">{b.user?.name}</p>
                        <p className="text-xs text-slate-500">{b.user?.email}</p>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{b.tickets}</td>
                      <td className="px-4 py-3 font-semibold text-slate-900">{formatPrice(b.totalPrice)}</td>
                      <td className="px-4 py-3 text-slate-600">{formatDateTime(b.bookedAt)}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            b.status === "CONFIRMED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {b.status === "CONFIRMED" ? "Confirmed" : "Cancelled"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </Modal>
  );
}

/* ---------- page ---------- */

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [modal, setModal] = useState(null); // { type, event }
  const [toast, setToast] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await adminGetEvents();
      setEvents(res.events || []);
    } catch (err) {
      setError(errorMessage(err, "Failed to load events"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Dashboard "Add new event" button links here with ?new=1
  useEffect(() => {
    if (searchParams.get("new") === "1") {
      setModal({ type: "form", event: null });
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const close = () => setModal(null);

  const replaceEvent = (updated) =>
    setEvents((list) => list.map((e) => (e.id === updated.id ? updated : e)));

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events
      .filter((e) => categoryFilter === "ALL" || e.category === categoryFilter)
      .filter(
        (e) =>
          !q ||
          e.name.toLowerCase().includes(q) ||
          e.venue.toLowerCase().includes(q) ||
          e.eventCode.toLowerCase().includes(q)
      )
      .sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));
  }, [events, search, categoryFilter]);

  const actionBtn =
    "rounded-md px-2.5 py-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-300";

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar />

      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Manage events</h1>
            <p className="mt-2 text-slate-500">Create, edit and delete events, add seats and see who booked.</p>
          </div>
          <button
            onClick={() => setModal({ type: "form", event: null })}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Add new event
          </button>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, venue or code"
            aria-label="Search events"
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:max-w-sm"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="ALL">All categories</option>
            {categoryKeys.map((k) => (
              <option key={k} value={k}>
                {categoryMeta[k].label}
              </option>
            ))}
          </select>
        </div>

        {/* List */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {loading ? (
            <p className="p-8 text-center text-slate-500">Loading events...</p>
          ) : error ? (
            <div className="p-8 text-center">
              <p className="font-semibold text-red-600">{error}</p>
              <button onClick={load} className="mt-3 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white">
                Try again
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-semibold text-slate-800">
                {events.length === 0 ? "No events yet." : "No events match your filters."}
              </p>
              {events.length === 0 && (
                <button
                  onClick={() => setModal({ type: "form", event: null })}
                  className="mt-3 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
                >
                  Create your first event
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Event</th>
                    <th className="px-5 py-3 font-medium">Date and time</th>
                    <th className="px-5 py-3 font-medium">Venue</th>
                    <th className="px-5 py-3 font-medium">Price</th>
                    <th className="px-5 py-3 font-medium">Seats left</th>
                    <th className="px-5 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((e) => {
                    const meta = getCategory(e.category);
                    const ended = new Date(e.dateTime) <= new Date();
                    return (
                      <tr key={e.id} className="align-top hover:bg-slate-50/60">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-900">{e.name}</p>
                          <div className="mt-1 flex items-center gap-2">
                            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${meta.badge}`}>{meta.label}</span>
                            <span className="text-xs text-slate-400">{e.eventCode}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {formatDateTime(e.dateTime)}
                          {ended && <span className="ml-2 rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-600">Started</span>}
                        </td>
                        <td className="px-5 py-4 text-slate-600">{e.venue}</td>
                        <td className="px-5 py-4 font-semibold text-slate-900">{formatPrice(e.ticketPrice)}</td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                              e.seatsAvailable === 0
                                ? "bg-red-100 text-red-700"
                                : e.seatsAvailable <= 20
                                ? "bg-amber-100 text-amber-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {e.seatsAvailable === 0 ? "Sold out" : e.seatsAvailable}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex flex-wrap justify-end gap-1.5">
                            <button onClick={() => setModal({ type: "bookings", event: e })} className={`${actionBtn} bg-slate-100 text-slate-700 hover:bg-slate-200`}>
                              Bookings
                            </button>
                            <button onClick={() => setModal({ type: "seats", event: e })} className={`${actionBtn} bg-emerald-50 text-emerald-700 hover:bg-emerald-100`}>
                              Add seats
                            </button>
                            <button onClick={() => setModal({ type: "form", event: e })} className={`${actionBtn} bg-indigo-50 text-indigo-700 hover:bg-indigo-100`}>
                              Edit
                            </button>
                            <button onClick={() => setModal({ type: "delete", event: e })} className={`${actionBtn} bg-red-50 text-red-700 hover:bg-red-100`}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {modal?.type === "form" && (
        <EventFormModal
          event={modal.event}
          onClose={close}
          onSaved={(saved, wasEdit) => {
            if (wasEdit) replaceEvent(saved);
            else setEvents((list) => [saved, ...list]);
            showToast(wasEdit ? "Event updated" : "Event created");
            close();
          }}
        />
      )}
      {modal?.type === "delete" && (
        <DeleteModal
          event={modal.event}
          onClose={close}
          onDeleted={(deleted, message) => {
            setEvents((list) => list.filter((e) => e.id !== deleted.id));
            showToast(message || "Event deleted");
            close();
          }}
        />
      )}
      {modal?.type === "seats" && (
        <AddSeatsModal
          event={modal.event}
          onClose={close}
          onAdded={(updated, n) => {
            replaceEvent(updated);
            showToast(`${n} seats added`);
            close();
          }}
        />
      )}
      {modal?.type === "bookings" && <EventBookingsModal event={modal.event} onClose={close} />}

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

export default ManageEvents;