
// import { useState } from "react";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// function AdminNavbar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const linkClass = ({ isActive }) =>
//     `rounded-lg px-3 py-2 text-sm font-medium transition ${
//       isActive
//         ? "bg-indigo-50 text-indigo-700"
//         : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
//     }`;

//   const handleLogout = () => {
//     logout();
//     setMenuOpen(false);
//     navigate("/login");
//   };

//   return (
//     <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
//         <Link to="/admin" className="text-xl font-extrabold text-slate-900">
//           Event<span className="text-indigo-600">ly.</span>
//           {/* <span className="ml-2 rounded-md bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700">
//             ADMIN
//           </span> */}
//         </Link>

//         <div className="hidden items-center gap-2 md:flex">
//           <NavLink to="/admin" end className={linkClass}>Dashboard</NavLink>
//           <NavLink to="/admin/events" className={linkClass}>Manage Events</NavLink>
//           <NavLink to="/admin/bookings" className={linkClass}>Bookings</NavLink>
//         </div>

//         <div className="hidden items-center gap-4 md:flex">
//           <span className="text-sm font-medium text-slate-600">
//             {user?.name || "Administrator"}
//           </span>

//           <button
//             type="button"
//             onClick={handleLogout}
//             className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//           >
//             Logout
//           </button>
//         </div>

//         <button
//           type="button"
//           onClick={() => setMenuOpen(!menuOpen)}
//           className="rounded-lg p-2 text-2xl text-slate-700 hover:bg-slate-100 md:hidden"
//           aria-label="Toggle admin navigation"
//           aria-expanded={menuOpen}
//         >
//           {menuOpen ? "×" : "☰"}
//         </button>
//       </div>

//       {menuOpen && (
//         <div className="flex flex-col gap-2 border-t border-slate-200 px-5 py-4 md:hidden">
//           <NavLink onClick={() => setMenuOpen(false)} to="/admin" end className={linkClass}>
//             Dashboard
//           </NavLink>

//           <NavLink onClick={() => setMenuOpen(false)} to="/admin/events" className={linkClass}>
//             Manage Events
//           </NavLink>

//           <NavLink onClick={() => setMenuOpen(false)} to="/admin/bookings" className={linkClass}>
//             Bookings
//           </NavLink>

//           {/* <p className="mt-2 text-sm text-slate-500">
//             {user?.name || "Administrator"}
//           </p> */}

//           <button
//             type="button"
//             onClick={handleLogout}
//             className="rounded-lg border px-3 py-2 text-left text-sm font-semibold text-slate-700"
//           >
//             Logout
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// }

// export default AdminNavbar;


// Save as: src/components/AdminNavbar.jsx
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/events", label: "Manage Events" },
  { to: "/admin/bookings", label: "Bookings" },
];

function AdminNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  const name = user?.name || "Administrator";
  const initial = name.trim().charAt(0).toUpperCase();

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close on Escape, on a click outside the navbar, and when the screen grows to desktop size
  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout(); // works whether logout is sync or async
    } finally {
      setLoggingOut(false);
      setMenuOpen(false);
      navigate("/login", { replace: true });
    }
  };

  return (
    <nav ref={navRef} className="sticky top-0 z-50 border-b border-slate-200 bg-white" aria-label="Admin navigation">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5">
        {/* Brand */}
        <Link to="/admin" className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
          <span>
            Event<span className="text-indigo-600">ly.</span>
          </span>
          <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700">
            Admin
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop user area */}
        <div className="hidden items-center gap-3 md:flex">
          

          <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white"
              aria-hidden="true"
            >
              {initial}
            </span>
            <span className="max-w-[10rem] truncate text-sm font-medium text-slate-700">{name}</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-300 md:hidden"
          aria-label={menuOpen ? "Close admin menu" : "Open admin menu"}
          aria-expanded={menuOpen}
          aria-controls="admin-mobile-menu"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="admin-mobile-menu" className="border-t border-slate-200 px-5 py-4 md:hidden">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-bold text-white"
              aria-hidden="true"
            >
              {initial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">{name}</p>
              {user?.email && <p className="truncate text-xs text-slate-500">{user.email}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-3 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      )}
    </nav>
  );
}

export default AdminNavbar;