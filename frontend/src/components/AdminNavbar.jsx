
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/admin" className="text-xl font-extrabold text-slate-900">
          Event<span className="text-indigo-600">ly.</span>
          <span className="ml-2 rounded-md bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700">
            ADMIN
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/admin" end className={linkClass}>Dashboard</NavLink>
          <NavLink to="/admin/events" className={linkClass}>Manage Events</NavLink>
          <NavLink to="/admin/bookings" className={linkClass}>Bookings</NavLink>
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <span className="text-sm font-medium text-slate-600">
            {user?.name || "Administrator"}
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Logout
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-2xl text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle admin navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-2 border-t border-slate-200 px-5 py-4 md:hidden">
          <NavLink onClick={() => setMenuOpen(false)} to="/admin" end className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink onClick={() => setMenuOpen(false)} to="/admin/events" className={linkClass}>
            Manage Events
          </NavLink>

          <NavLink onClick={() => setMenuOpen(false)} to="/admin/bookings" className={linkClass}>
            Bookings
          </NavLink>

          <p className="mt-2 text-sm text-slate-500">
            {user?.name || "Administrator"}
          </p>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border px-3 py-2 text-left text-sm font-semibold text-slate-700"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default AdminNavbar;
