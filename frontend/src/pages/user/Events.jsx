


// // Save as: src/pages/user/Events.jsx
// import { useEffect, useMemo, useState } from "react";
// import { Link, useSearchParams } from "react-router-dom";
// import { getEvents } from "../../services/eventService";
// import Navbar from "../../components/Navbar";
// import { CategoryImage, categoryKeys, categoryMeta, getCategory } from "../../utils/eventCategories";

// const formatPrice = (value) => {
//   const n = Number(value);
//   return n === 0 ? "Free" : `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
// };

// const formatDate = (value) =>
//   new Date(value).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

// const formatTime = (value) =>
//   new Date(value).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });

// function SkeletonCard() {
//   return (
//     <div className="animate-pulse overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
//       <div className="h-48 bg-slate-200" />
//       <div className="space-y-3 p-5">
//         <div className="h-5 w-3/4 rounded bg-slate-200" />
//         <div className="h-4 w-1/2 rounded bg-slate-200" />
//         <div className="h-4 w-2/3 rounded bg-slate-200" />
//         <div className="h-10 rounded-lg bg-slate-200" />
//       </div>
//     </div>
//   );
// }

// function EventCard({ event }) {
//   const meta = getCategory(event.category);
//   const date = new Date(event.dateTime);
//   const ended = date < new Date();
//   const soldOut = event.seatsAvailable <= 0;
//   const fewLeft = !soldOut && event.seatsAvailable <= 20;

//   let status = null;
//   if (ended) status = { text: "Ended", style: "bg-slate-800 text-white" };
//   else if (soldOut) status = { text: "Sold out", style: "bg-red-600 text-white" };
//   else if (fewLeft) status = { text: `Only ${event.seatsAvailable} left`, style: "bg-amber-500 text-white" };

//   return (
//     <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
//       <CategoryImage category={event.category} className="h-48">
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

//         <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${meta.badge}`}>
//           {meta.label}
//         </span>

//         {status && (
//           <span className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${status.style}`}>
//             {status.text}
//           </span>
//         )}

//         <div className="absolute bottom-4 left-4 flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-white text-slate-900 shadow-lg">
//           <span className="text-xs font-medium text-slate-500">
//             {date.toLocaleDateString("en-IN", { month: "short" })}
//           </span>
//           <span className="text-xl font-extrabold leading-none">{date.getDate()}</span>
//         </div>
//       </CategoryImage>

//       <div className="flex flex-1 flex-col p-5">
//         <h2 className="text-lg font-bold leading-snug text-slate-900">{event.name}</h2>

//         <dl className="mt-3 space-y-1.5 text-sm text-slate-600">
//           <div className="flex gap-2">
//             <dt className="w-14 shrink-0 text-slate-400">Venue</dt>
//             <dd>{event.venue}</dd>
//           </div>
//           <div className="flex gap-2">
//             <dt className="w-14 shrink-0 text-slate-400">When</dt>
//             <dd>
//               {formatDate(event.dateTime)}, {formatTime(event.dateTime)}
//             </dd>
//           </div>
//           <div className="flex gap-2">
//             <dt className="w-14 shrink-0 text-slate-400">Seats</dt>
//             <dd>{event.seatsAvailable > 0 ? `${event.seatsAvailable} available` : "None left"}</dd>
//           </div>
//         </dl>

//         <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
//           <div>
//             <p className="text-xs text-slate-400">Ticket price</p>
//             <p className="text-xl font-extrabold text-slate-900">{formatPrice(event.ticketPrice)}</p>
//           </div>
//           <Link
//             to={`/events/${event.id}`}
//             className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300"
//           >
//             {ended || soldOut ? "View details" : "Book now"}
//           </Link>
//         </div>

//         <p className="mt-3 text-xs text-slate-400">Code: {event.eventCode}</p>
//       </div>
//     </article>
//   );
// }

// function Events() {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [searchParams, setSearchParams] = useSearchParams();

//   const category = searchParams.get("category") || "ALL";
//   const search = searchParams.get("search") || "";

//   const fetchEvents = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const response = await getEvents();
//       setEvents(response.events || []);
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to load events");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   const updateParam = (key, value) => {
//     const next = new URLSearchParams(searchParams);
//     if (value && value !== "ALL") next.set(key, value);
//     else next.delete(key);
//     setSearchParams(next, { replace: true });
//   };

//   const filtered = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     return events
//       .filter((e) => category === "ALL" || e.category === category)
//       .filter(
//         (e) =>
//           !q ||
//           e.name?.toLowerCase().includes(q) ||
//           e.venue?.toLowerCase().includes(q) ||
//           e.eventCode?.toLowerCase().includes(q)
//       )
//       .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime));
//   }, [events, category, search]);

//   const hasFilters = category !== "ALL" || search;

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />

//       {/* Header */}
//       <header className="bg-slate-950">
//         <div className="mx-auto max-w-6xl px-5 py-12">
//           <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Upcoming events</h1>
//           <p className="mt-2 text-slate-300">Find an event and book your tickets.</p>

//           <div className="mt-6 max-w-xl">
//             <label htmlFor="event-search" className="sr-only">
//               Search events
//             </label>
//             <input
//               id="event-search"
//               type="search"
//               value={search}
//               onChange={(e) => updateParam("search", e.target.value)}
//               placeholder="Search by event name, venue or code"
//               className="w-full rounded-xl bg-white px-4 py-3 text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-400"
//             />
//           </div>
//         </div>
//       </header>

//       <main className="mx-auto max-w-6xl px-5 py-8">
//         {/* Category filters */}
//         <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Event categories">
//           {["ALL", ...categoryKeys].map((key) => {
//             const active = category === key;
//             return (
//               <button
//                 key={key}
//                 type="button"
//                 role="tab"
//                 aria-selected={active}
//                 onClick={() => updateParam("category", key)}
//                 className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
//                   active
//                     ? "bg-indigo-600 text-white"
//                     : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
//                 }`}
//               >
//                 {key === "ALL" ? "All events" : categoryMeta[key].label}
//               </button>
//             );
//           })}
//         </div>

//         {!loading && !error && (
//           <p className="mt-4 text-sm text-slate-500">
//             {filtered.length} {filtered.length === 1 ? "event" : "events"} found
//           </p>
//         )}

//         {/* States */}
//         {loading ? (
//           <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {Array.from({ length: 6 }).map((_, i) => (
//               <SkeletonCard key={i} />
//             ))}
//           </div>
//         ) : error ? (
//           <div className="mt-6 rounded-2xl bg-white p-10 text-center ring-1 ring-red-200">
//             <p className="font-semibold text-red-600">{error}</p>
//             <button
//               type="button"
//               onClick={fetchEvents}
//               className="mt-4 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
//             >
//               Try again
//             </button>
//           </div>
//         ) : filtered.length === 0 ? (
//           <div className="mt-6 rounded-2xl bg-white p-10 text-center ring-1 ring-slate-200">
//             <p className="font-semibold text-slate-800">
//               {hasFilters ? "No events match your search." : "No events available right now."}
//             </p>
//             <p className="mt-1 text-sm text-slate-500">
//               {hasFilters ? "Try another category or a different search." : "Check back soon for new events."}
//             </p>
//             {hasFilters && (
//               <button
//                 type="button"
//                 onClick={() => setSearchParams({}, { replace: true })}
//                 className="mt-4 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
//               >
//                 Clear filters
//               </button>
//             )}
//           </div>
//         ) : (
//           <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {filtered.map((event) => (
//               <EventCard key={event.id} event={event} />
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// export default Events;



// Save as: src/pages/user/Events.jsx
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getEvents } from "../../services/eventService";
import Navbar from "../../components/Navbar";
import { CategoryImage, categoryKeys, categoryMeta, getCategory } from "../../utils/eventCategories";

const formatPrice = (value) => {
  const n = Number(value);
  return n === 0 ? "Free" : `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
};

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

const formatTime = (value) =>
  new Date(value).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });

function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
      <div className="h-48 bg-slate-200" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-1/2 rounded bg-slate-200" />
        <div className="h-4 w-2/3 rounded bg-slate-200" />
        <div className="h-10 rounded-lg bg-slate-200" />
      </div>
    </div>
  );
}

function EventCard({ event }) {
  const meta = getCategory(event.category);
  const date = new Date(event.dateTime);
  const ended = date < new Date();
  const soldOut = event.seatsAvailable <= 0;
  const fewLeft = !soldOut && event.seatsAvailable <= 20;

  let status = null;
  if (ended) status = { text: "Ended", style: "bg-slate-800 text-white" };
  else if (soldOut) status = { text: "Sold out", style: "bg-red-600 text-white" };
  else if (fewLeft) status = { text: `Only ${event.seatsAvailable} left`, style: "bg-amber-500 text-white" };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg">
      <CategoryImage category={event.category} className="h-48">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${meta.badge}`}>
          {meta.label}
        </span>

        {status && (
          <span className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${status.style}`}>
            {status.text}
          </span>
        )}

        <div className="absolute bottom-4 left-4 flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-white text-slate-900 shadow-lg">
          <span className="text-xs font-medium text-slate-500">
            {date.toLocaleDateString("en-IN", { month: "short" })}
          </span>
          <span className="text-xl font-extrabold leading-none">{date.getDate()}</span>
        </div>
      </CategoryImage>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-lg font-bold leading-snug text-slate-900">{event.name}</h2>

        <dl className="mt-3 space-y-1.5 text-sm text-slate-600">
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-slate-400">Venue</dt>
            <dd>{event.venue}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-slate-400">When</dt>
            <dd>
              {formatDate(event.dateTime)}, {formatTime(event.dateTime)}
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-slate-400">Seats</dt>
            <dd>{event.seatsAvailable > 0 ? `${event.seatsAvailable} available` : "None left"}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs text-slate-400">Ticket price</p>
            <p className="text-xl font-extrabold text-slate-900">{formatPrice(event.ticketPrice)}</p>
          </div>
          <div className="flex items-center gap-2">
            {ended || soldOut ? (
              <>
                <Link
                  to={`/events/${event.id}`}
                  className="px-2 py-2.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500"
                >
                  Details
                </Link>
                <button
                  type="button"
                  disabled
                  className="cursor-not-allowed rounded-lg bg-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-500"
                >
                  {ended ? "Event started" : "Sold out"}
                </button>
              </>
            ) : (
              <Link
                to={`/events/${event.id}`}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              >
                Book now
              </Link>
            )}
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-400">Code: {event.eventCode}</p>
      </div>
    </article>
  );
}

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "ALL";
  const search = searchParams.get("search") || "";

  const fetchEvents = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getEvents();
      setEvents(response.events || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== "ALL") next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events
      .filter((e) => category === "ALL" || e.category === category)
      .filter(
        (e) =>
          !q ||
          e.name?.toLowerCase().includes(q) ||
          e.venue?.toLowerCase().includes(q) ||
          e.eventCode?.toLowerCase().includes(q)
      )
      .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime));
  }, [events, category, search]);

  const hasFilters = category !== "ALL" || search;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <header className="bg-slate-950">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Upcoming events</h1>
          <p className="mt-2 text-slate-300">Find an event and book your tickets.</p>

          <div className="mt-6 max-w-xl">
            <label htmlFor="event-search" className="sr-only">
              Search events
            </label>
            <input
              id="event-search"
              type="search"
              value={search}
              onChange={(e) => updateParam("search", e.target.value)}
              placeholder="Search by event name, venue or code"
              className="w-full rounded-xl bg-white px-4 py-3 text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        {/* Category filters */}
        <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Event categories">
          {["ALL", ...categoryKeys].map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => updateParam("category", key)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                }`}
              >
                {key === "ALL" ? "All events" : categoryMeta[key].label}
              </button>
            );
          })}
        </div>

        {!loading && !error && (
          <p className="mt-4 text-sm text-slate-500">
            {filtered.length} {filtered.length === 1 ? "event" : "events"} found
          </p>
        )}

        {/* States */}
        {loading ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="mt-6 rounded-2xl bg-white p-10 text-center ring-1 ring-red-200">
            <p className="font-semibold text-red-600">{error}</p>
            <button
              type="button"
              onClick={fetchEvents}
              className="mt-4 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Try again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-white p-10 text-center ring-1 ring-slate-200">
            <p className="font-semibold text-slate-800">
              {hasFilters ? "No events match your search." : "No events available right now."}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {hasFilters ? "Try another category or a different search." : "Check back soon for new events."}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => setSearchParams({}, { replace: true })}
                className="mt-4 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Events;