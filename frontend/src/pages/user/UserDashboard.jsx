
import Navbar from "../../components/Navbar";
import { Link } from "react-router-dom";

function UserDashboard() {
  const stats = [
    {
      title: "My Bookings",
      value: "0",
      description: "Total reservations",
    },
    {
      title: "Upcoming Events",
      value: "0",
      description: "Events to attend",
    },
    {
      title: "Completed Events",
      value: "0",
      description: "Events attended",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600">
            USER PANEL
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            My Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Discover events and manage your ticket bookings.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
                {stat.value}
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-10">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Quick Actions
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Explore Events
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Find upcoming events and book your tickets.
              </p>

              <Link
                to="/events"
                className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                Explore Events
                </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                My Bookings
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Check your tickets and booking history.
              </p>

              <Link
                to="/bookings"
                className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                View Bookings
                </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-indigo-600 p-8 text-white">
          <h2 className="text-2xl font-bold">
            Discover Something Amazing!
          </h2>

          <p className="mt-2 text-indigo-100">
            Find exciting events, reserve your seats and enjoy
            unforgettable experiences.
          </p>
        </div>
      </main>
    </div>
  );
}

export default UserDashboard;
