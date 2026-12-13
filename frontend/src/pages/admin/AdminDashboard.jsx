// Save as: src/pages/admin/AdminDashboard.jsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";
import { useAuth } from "../../context/AuthContext";
import { adminGetAllBookings, adminGetEvents, errorMessage } from "../../services/adminService";
import { formatDateTime, formatPrice } from "../../utils/format.js";

function StatusBadge({ status }) {
  const confirmed = status === "CONFIRMED";
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
        confirmed ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
      }`}
    >
      {confirmed ? "Confirmed" : "Cancelled"}
    </span>
  );
}

function AdminDashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [e, b] = await Promise.all([adminGetEvents(), adminGetAllBookings()]);
      setEvents(e.events || []);
      setBookings(b.bookings || []);
    } catch (err) {
      setError(errorMessage(err, "Failed to load dashboard data"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const stats = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === "CONFIRMED");
    return {
      totalEvents: events.length,
      upcoming: events.filter((e) => new Date(e.dateTime) > new Date()).length,
      totalBookings: bookings.length,
      confirmed: confirmed.length,
      revenue: confirmed.reduce((sum, b) => sum + Number(b.totalPrice), 0),
    };
  }, [events, bookings]);

  const needsAttention = useMemo(
    () =>
      events
        .filter((e) => new Date(e.dateTime) > new Date() && e.seatsAvailable <= 20)
        .sort((a, b) => a.seatsAvailable - b.seatsAvailable)
        .slice(0, 5),
    [events]
  );

  const recent = bookings.slice(0, 6);

  const cards = [
    { title: "Total events", value: stats.totalEvents, note: `${stats.upcoming} upcoming` },
    { title: "Total bookings", value: stats.totalBookings, note: "All customer bookings" },
    { title: "Confirmed bookings", value: stats.confirmed, note: "Active tickets" },
    { title: "Revenue", value: formatPrice(stats.revenue), note: "From confirmed bookings" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar />

      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Admin dashboard</h1>
            <p className="mt-2 text-slate-500">
              Welcome back{user?.name ? `, ${user.name}` : ""}. Here is how your events are doing.
            </p>
          </div>
          <Link
            to="/admin/events?new=1"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Add new event
          </Link>
        </div>

        {error && (
          <div className="mt-6 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span>{error}</span>
            <button onClick={load} className="font-semibold underline">
              Try again
            </button>
          </div>
        )}

        {/* Stats */}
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

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Recent bookings */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-3">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">Recent bookings</h2>
              <Link to="/admin/bookings" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
                View all
              </Link>
            </div>

            {loading ? (
              <p className="p-6 text-sm text-slate-500">Loading...</p>
            ) : recent.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">No bookings yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recent.map((b) => (
                  <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-900">{b.user?.name}</p>
                      <p className="truncate text-sm text-slate-500">
                        {b.tickets} × {b.event?.name}
                      </p>
                      <p className="text-xs text-slate-400">{formatDateTime(b.bookedAt)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-900">{formatPrice(b.totalPrice)}</p>
                      <StatusBadge status={b.status} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Needs attention */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
            <div className="border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">Running low on seats</h2>
              <p className="text-sm text-slate-500">Upcoming events with 20 seats or fewer.</p>
            </div>

            {loading ? (
              <p className="p-6 text-sm text-slate-500">Loading...</p>
            ) : needsAttention.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">All upcoming events have plenty of seats.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {needsAttention.map((e) => (
                  <li key={e.id} className="flex items-center justify-between gap-3 px-6 py-4">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-900">{e.name}</p>
                      <p className="text-xs text-slate-400">{formatDateTime(e.dateTime)}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        e.seatsAvailable === 0 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {e.seatsAvailable === 0 ? "Sold out" : `${e.seatsAvailable} left`}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="border-t border-slate-100 px-6 py-4">
              <Link to="/admin/events" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
                Manage events and add seats
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
