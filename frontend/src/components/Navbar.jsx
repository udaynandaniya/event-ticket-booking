// import { useState } from "react";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const { user, isAuthenticated, logout } = useAuth();
//   const navigate = useNavigate();

//   const linkClass = ({ isActive }) =>
//     `transition hover:text-indigo-600 ${
//       isActive ? "text-indigo-600 font-semibold" : "text-slate-600"
//     }`;

//   const handleLogout = () => {
//     logout();
//     setMenuOpen(false);
//     navigate("/");
//   };

//   const dashboardPath =
//     user?.role === "ADMIN" ? "/admin" : "/dashboard";

//   return (
//     <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

//         <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
//           Event<span className="text-indigo-600">ly.</span>
//         </Link>

//         {/* Desktop Navigation */}
//         <div className="hidden items-center gap-8 md:flex">
//           <NavLink to="/" className={linkClass}>
//             Home
//           </NavLink>

//           <NavLink to="/events" className={linkClass}>
//             Events
//           </NavLink>

//           {isAuthenticated && (
//             <NavLink to="/bookings" className={linkClass}>
//               My Bookings
//             </NavLink>
//           )}

         
//         </div>

//         {/* Desktop Authentication */}
//         <div className="hidden items-center gap-3 md:flex">
//           {isAuthenticated ? (
//             <>
//               <Link
//                 to={dashboardPath}
//                 className="rounded-lg px-4 py-2 font-semibold text-indigo-600 hover:bg-indigo-50"
//               >
//                 Dashboard
//               </Link>

//               <button
//                 onClick={handleLogout}
//                 className="rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white transition hover:bg-slate-700"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link
//                 to="/login"
//                 className="rounded-lg px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100"
//               >
//                 Login
//               </Link>

//               <Link
//                 to="/signup"
//                 className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
//               >
//                 Get Started
//               </Link>
//             </>
//           )}
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           type="button"
//           onClick={() => setMenuOpen(!menuOpen)}
//           className="rounded-lg p-2 text-2xl text-slate-700 hover:bg-slate-100 md:hidden"
//           aria-label="Toggle navigation"
//           aria-expanded={menuOpen}
//         >
//           {menuOpen ? "×" : "☰"}
//         </button>
//       </div>

//       {/* Mobile Navigation */}
//       {menuOpen && (
//         <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
//           <div className="flex flex-col gap-4">

//             <NavLink
//               onClick={() => setMenuOpen(false)}
//               to="/"
//               className={linkClass}
//             >
//               Home
//             </NavLink>

//             <NavLink
//               onClick={() => setMenuOpen(false)}
//               to="/events"
//               className={linkClass}
//             >
//               Events
//             </NavLink>

//             {isAuthenticated && (
//               <NavLink
//                 onClick={() => setMenuOpen(false)}
//                 to="/bookings"
//                 className={linkClass}
//               >
//                 My Bookings
//               </NavLink>
//             )}

//             <a
//               onClick={() => setMenuOpen(false)}
//               href="/#about"
//               className="text-slate-600"
//             >
//               About
//             </a>

//             {isAuthenticated ? (
//               <>
//                 <span className="font-medium text-slate-700">
//                   Hello, {user?.name}
//                 </span>

//                 <Link
//                   onClick={() => setMenuOpen(false)}
//                   to={dashboardPath}
//                   className="font-semibold text-indigo-600"
//                 >
//                   Dashboard
//                 </Link>

//                 <button
//                   onClick={handleLogout}
//                   className="rounded-lg bg-slate-900 px-4 py-2.5 text-center font-semibold text-white"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link
//                   onClick={() => setMenuOpen(false)}
//                   to="/login"
//                   className="text-slate-700"
//                 >
//                   Login
//                 </Link>

//                 <Link
//                   onClick={() => setMenuOpen(false)}
//                   to="/signup"
//                   className="rounded-lg bg-indigo-600 px-4 py-2.5 text-center font-semibold text-white"
//                 >
//                   Create Account
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }

// export default Navbar;



// Save as: src/components/Navbar.jsx
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  const isAdmin = user?.role === "ADMIN";
  const dashboardPath = isAdmin ? "/admin" : "/dashboard";
  const dashboardLabel = isAdmin ? "Admin panel" : "Dashboard";

  const name = user?.name || "Account";
  const initial = name.trim().charAt(0).toUpperCase();

  // Admins have their own panel, and /events and /bookings are user-only pages,
  // so those links are only shown to guests and regular users.
  const links = [
    { to: "/", label: "Home", end: true },
    ...(!isAdmin ? [{ to: "/events", label: "Events" }] : []),
    ...(isAuthenticated && !isAdmin ? [{ to: "/bookings", label: "My Bookings" }] : []),
  ];

  const desktopLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
      isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  // Close the mobile menu when the page changes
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
      navigate("/", { replace: true });
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5">
        {/* Brand */}
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
          Event<span className="text-indigo-600">ly.</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={desktopLinkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop auth area */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <Link
                to={dashboardPath}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
              >
                {dashboardLabel}
              </Link>

              <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {initial}
                </span>
                <span className="max-w-[9rem] truncate text-sm font-medium text-slate-700">{name}</span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-60"
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-300 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          {isAuthenticated && (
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
          )}

          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={desktopLinkClass}>
                {l.label}
              </NavLink>
            ))}
            {isAuthenticated && (
              <Link
                to={dashboardPath}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
              >
                {dashboardLabel}
              </Link>
            )}
          </div>

          <div className="mt-3 flex flex-col gap-2">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60"
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-700"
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