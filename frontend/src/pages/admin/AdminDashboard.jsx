
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";

function AdminDashboard() {
  const stats = [
    {
      title: "Total Events",
      value: "0",
      description: "Events created",
    },
    {
      title: "Total Bookings",
      value: "0",
      description: "All customer bookings",
    },
    {
      title: "Confirmed Bookings",
      value: "0",
      description: "Successfully booked tickets",
    },
    {
      title: "Revenue",
      value: "₹0",
      description: "Total booking revenue",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar />

      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600">
            ADMIN PANEL
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Manage events and monitor your booking platform.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* Management */}
        <div className="mt-10">
          <h2 className="mb-5 text-xl font-bold text-slate-900">
            Management
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">
                Manage Events
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Create, update and delete events.
              </p>

              <Link
                to="/admin/events"
                className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Manage Events
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">
                Manage Bookings
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                View and monitor customer bookings.
              </p>

              <Link
                to="/admin/bookings"
                className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                View Bookings
              </Link>
            </div>
          </div>
        </div>

        {/* Welcome */}
        <div className="mt-10 rounded-2xl bg-indigo-600 p-8 text-white">
          <h2 className="text-2xl font-bold">
            Welcome to Evently Admin!
          </h2>

          <p className="mt-2 text-indigo-100">
            Manage your events and keep track of bookings from one place.
          </p>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
