
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `transition hover:text-indigo-600 ${
      isActive ? "text-indigo-600 font-semibold" : "text-slate-600"
    }`;

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
          Event<span className="text-indigo-600">ly.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <a href="/#events" className="text-slate-600 transition hover:text-indigo-600">
            Events
          </a>
          <a href="/#about" className="text-slate-600 transition hover:text-indigo-600">
            About
          </a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <span className="font-medium text-slate-700">
                Hello, {user.name}
              </span>

              <Link
                to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                className="rounded-lg px-4 py-2 font-semibold text-indigo-600 hover:bg-indigo-50"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white transition hover:bg-slate-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-lg px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100">
                Login
              </Link>

              <Link to="/signup" className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-2xl text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link onClick={() => setMenuOpen(false)} to="/" className="text-slate-700">
              Home
            </Link>

            <a onClick={() => setMenuOpen(false)} href="/#events" className="text-slate-700">
              Events
            </a>

            <a onClick={() => setMenuOpen(false)} href="/#about" className="text-slate-700">
              About
            </a>

            {isAuthenticated ? (
              <>
                <span className="font-medium text-slate-700">
                  Hello, {user.name}
                </span>

                <Link
                  onClick={() => setMenuOpen(false)}
                  to={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  className="text-indigo-600 font-semibold"
                >
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-slate-900 px-4 py-2.5 text-center font-semibold text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link onClick={() => setMenuOpen(false)} to="/login" className="text-slate-700">
                  Login
                </Link>

                <Link
                  onClick={() => setMenuOpen(false)}
                  to="/signup"
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-center font-semibold text-white"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
