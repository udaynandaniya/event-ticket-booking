
// // // // import { Link } from "react-router-dom";
// // // // import Navbar from "../components/Navbar";

// // // // function Home() {
// // // //   return (
// // // //     <div className="min-h-screen bg-white">
// // // //       <Navbar />

// // // //       <main>
// // // //         <section className="overflow-hidden bg-slate-950">
// // // //           <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:py-32">
// // // //             <div>
// // // //               <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-300">
// // // //                 Discover. Book. Experience.
// // // //               </span>

// // // //               <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
// // // //                 Your next great
// // // //                 <span className="block text-indigo-400">experience starts here.</span>
// // // //               </h1>

// // // //               <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
// // // //                 Find exciting events, explore unforgettable experiences, and
// // // //                 book your tickets with just a few clicks.
// // // //               </p>

// // // //               <div className="mt-9 flex flex-wrap gap-4">
// // // //                 <a
// // // //                   href="#events"
// // // //                   className="rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-indigo-500"
// // // //                 >
// // // //                   Explore Events
// // // //                 </a>
// // // //                 <Link
// // // //                   to="/signup"
// // // //                   className="rounded-xl border border-slate-600 px-7 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white/10"
// // // //                 >
// // // //                   Create Account
// // // //                 </Link>
// // // //               </div>

// // // //               <div className="mt-12 flex flex-wrap gap-10">
// // // //                 <div>
// // // //                   <p className="text-2xl font-bold text-white">Easy</p>
// // // //                   <p className="mt-1 text-sm text-slate-400">Online booking</p>
// // // //                 </div>
// // // //                 <div>
// // // //                   <p className="text-2xl font-bold text-white">Secure</p>
// // // //                   <p className="mt-1 text-sm text-slate-400">Account access</p>
// // // //                 </div>
// // // //                 <div>
// // // //                   <p className="text-2xl font-bold text-white">Fast</p>
// // // //                   <p className="mt-1 text-sm text-slate-400">Simple checkout</p>
// // // //                 </div>
// // // //               </div>
// // // //             </div>

// // // //             <div className="relative">
// // // //               <div className="absolute -inset-5 rounded-full bg-indigo-600/20 blur-3xl" />
// // // //               <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500 to-violet-800 p-8 shadow-2xl sm:p-12">
// // // //                 <div className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm">
// // // //                   <p className="text-sm font-semibold uppercase tracking-widest text-indigo-100">
// // // //                     Make memories
// // // //                   </p>
// // // //                   <h2 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
// // // //                     Moments worth showing up for.
// // // //                   </h2>
// // // //                   <p className="mt-5 leading-7 text-indigo-100">
// // // //                     Music, technology, sports, theatre and more — find
// // // //                     something you love.
// // // //                   </p>
// // // //                   <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-5">
// // // //                     <span className="text-sm text-indigo-100">Your event journey</span>
// // // //                     <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-indigo-700">
// // // //                       Starts now
// // // //                     </span>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </section>

// // // //         <section id="events" className="bg-slate-50 px-5 py-24">
// // // //           <div className="mx-auto max-w-7xl text-center">
// // // //             <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
// // // //               Explore experiences
// // // //             </p>
// // // //             <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
// // // //               Find events you'll love
// // // //             </h2>
// // // //             <p className="mx-auto mt-4 max-w-2xl text-slate-600">
// // // //               Discover events across different categories. Sign in to book
// // // //               tickets and manage your reservations.
// // // //             </p>

// // // //             <div className="mt-12 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
// // // //               {[
// // // //                 { name: "Concerts", description: "Live music and performances", symbol: "♫" },
// // // //                 { name: "Technology", description: "Conferences and tech events", symbol: "⌘" },
// // // //                 { name: "Sports", description: "Games and sporting events", symbol: "⚽" },
// // // //                 { name: "Theatre", description: "Drama and live entertainment", symbol: "✦" },
// // // //               ].map((category) => (
// // // //                 <div key={category.name} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
// // // //                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl font-bold text-indigo-600">
// // // //                     {category.symbol}
// // // //                   </div>
// // // //                   <h3 className="mt-5 text-xl font-bold text-slate-900">{category.name}</h3>
// // // //                   <p className="mt-2 text-sm text-slate-500">{category.description}</p>
// // // //                 </div>
// // // //               ))}
// // // //             </div>

// // // //             <p className="mt-10 text-sm text-slate-500">
// // // //               Event listings will appear here once we connect the events API.
// // // //             </p>
// // // //           </div>
// // // //         </section>

// // // //         <section id="about" className="px-5 py-20">
// // // //           <div className="mx-auto max-w-4xl rounded-3xl bg-indigo-600 px-7 py-12 text-center sm:px-12">
// // // //             <h2 className="text-3xl font-extrabold text-white">
// // // //               Ready to discover your next event?
// // // //             </h2>
// // // //             <p className="mt-4 text-indigo-100">
// // // //               Create your account and start exploring experiences.
// // // //             </p>
// // // //             <Link to="/signup" className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 font-bold text-indigo-700 transition hover:bg-indigo-50">
// // // //               Get Started
// // // //             </Link>
// // // //           </div>
// // // //         </section>
// // // //       </main>

// // // //       <footer className="border-t border-slate-200 px-5 py-7 text-center text-sm text-slate-500">
// // // //         © {new Date().getFullYear()} Evently. All rights reserved.
// // // //       </footer>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default Home;








// // // import { Link } from "react-router-dom";
// // // import Navbar from "../components/Navbar";
// // // import { useAuth } from "../context/AuthContext";

// // // function Home() {

// // //     const { user, isAuthenticated } = useAuth();


// // //   return (
    
// // //     <div className="min-h-screen bg-white">
// // //       <Navbar />

// // //       <main>
// // //         <section className="overflow-hidden bg-slate-950">
// // //           <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:py-32">
// // //             <div>
// // //               <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-300">
// // //                 Discover. Book. Experience.
// // //               </span>

// // //               <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
// // //                 Your next great
// // //                 <span className="block text-indigo-400">experience starts here.</span>
// // //               </h1>

// // //               <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
// // //                 Find exciting events, explore unforgettable experiences, and
// // //                 book your tickets with just a few clicks.
// // //               </p>

// // //             <div className="mt-9 flex flex-wrap gap-4">
// // //               {!isAuthenticated ? (
// // //                 <>
// // //                   <Link
// // //                     to="/events"
// // //                     className="rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-indigo-500"
// // //                   >
// // //                     Explore Events
// // //                   </Link>

// // //                   <Link
// // //                     to="/signup"
// // //                     className="rounded-xl border border-slate-600 px-7 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white/10"
// // //                   >
// // //                     Create Account
// // //                   </Link>
// // //                 </>
// // //               ) : (
// // //                 <a
// // //                   href="/events"
// // //                   className="rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-indigo-500"
// // //                 >
// // //                   Explore Events
// // //                 </a>
// // //               )}
// // //             </div>

// // //               <div className="mt-12 flex flex-wrap gap-10">
// // //                 <div>
// // //                   <p className="text-2xl font-bold text-white">Easy</p>
// // //                   <p className="mt-1 text-sm text-slate-400">Online booking</p>
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-2xl font-bold text-white">Secure</p>
// // //                   <p className="mt-1 text-sm text-slate-400">Account access</p>
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-2xl font-bold text-white">Fast</p>
// // //                   <p className="mt-1 text-sm text-slate-400">Simple checkout</p>
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             <div className="relative">
// // //               <div className="absolute -inset-5 rounded-full bg-indigo-600/20 blur-3xl" />
// // //               <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500 to-violet-800 p-8 shadow-2xl sm:p-12">
// // //                 <div className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm">
// // //                   <p className="text-sm font-semibold uppercase tracking-widest text-indigo-100">
// // //                     Make memories
// // //                   </p>
// // //                   <h2 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
// // //                     Moments worth showing up for.
// // //                   </h2>
// // //                   <p className="mt-5 leading-7 text-indigo-100">
// // //                     Music, technology, sports, theatre and more — find
// // //                     something you love.
// // //                   </p>
// // //                   <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-5">
// // //                     <span className="text-sm text-indigo-100">Your event journey</span>
// // //                     <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-indigo-700">
// // //                       Starts now
// // //                     </span>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </section>

// // //         <section id="events" className="bg-slate-50 px-5 py-24">
// // //           <div className="mx-auto max-w-7xl text-center">
// // //             <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
// // //               Explore experiences
// // //             </p>
// // //             <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
// // //               Find events you'll love
// // //             </h2>
// // //             <p className="mx-auto mt-4 max-w-2xl text-slate-600">
// // //               Discover events across different categories. Sign in to book
// // //               tickets and manage your reservations.
// // //             </p>

// // //             <div className="mt-12 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
// // //               {[
// // //                 { name: "Concerts", description: "Live music and performances", symbol: "♫" },
// // //                 { name: "Technology", description: "Conferences and tech events", symbol: "⌘" },
// // //                 { name: "Sports", description: "Games and sporting events", symbol: "⚽" },
// // //                 { name: "Theatre", description: "Drama and live entertainment", symbol: "✦" },
// // //               ].map((category) => (
// // //                 <div key={category.name} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
// // //                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl font-bold text-indigo-600">
// // //                     {category.symbol}
// // //                   </div>
// // //                   <h3 className="mt-5 text-xl font-bold text-slate-900">{category.name}</h3>
// // //                   <p className="mt-2 text-sm text-slate-500">{category.description}</p>
// // //                 </div>
// // //               ))}
// // //             </div>

// // //             <p className="mt-10 text-sm text-slate-500">
// // //               Event listings will appear here once we connect the events API.
// // //             </p>
// // //           </div>
// // //         </section>

// // //         <section id="about" className="px-5 py-20">
// // //           <div className="mx-auto max-w-4xl rounded-3xl bg-indigo-600 px-7 py-12 text-center sm:px-12">
// // //             <h2 className="text-3xl font-extrabold text-white">
// // //               Ready to discover your next event?
// // //             </h2>
// // //             <p className="mt-4 text-indigo-100">
// // //               Create your account and start exploring experiences.
// // //             </p>
// // //            {!isAuthenticated && (
// // //             <Link
// // //               to="/signup"
// // //               className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 font-bold text-indigo-700 transition hover:bg-indigo-50"
// // //             >
// // //               Get Started
// // //             </Link>
// // //           )}
// // //           </div>
// // //         </section>
// // //       </main>

// // //       <footer className="border-t border-slate-200 px-5 py-7 text-center text-sm text-slate-500">
// // //         © {new Date().getFullYear()} Evently. All rights reserved.
// // //       </footer>
// // //     </div>
// // //   );
// // // }

// // // export default Home;


// // import { useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import Navbar from "../components/Navbar";
// // import { useAuth } from "../context/AuthContext";

// // const categories = [
// //   { name: "Concerts", description: "Live music and performances", symbol: "♫", tint: "bg-rose-50 text-rose-600" },
// //   { name: "Technology", description: "Conferences, meetups and workshops", symbol: "⌘", tint: "bg-sky-50 text-sky-600" },
// //   { name: "Sports", description: "Matches, tournaments and runs", symbol: "⚽", tint: "bg-emerald-50 text-emerald-600" },
// //   { name: "Theatre", description: "Drama, comedy and live shows", symbol: "✦", tint: "bg-amber-50 text-amber-600" },
// // ];

// // // Sample data so the page looks complete. Replace with your events API later.
// // const sampleEvents = [
// //   { id: 1, title: "Sunset Live Sessions", category: "Concerts", month: "Jan", day: "18", place: "Riverfront Arena", price: "From ₹799" },
// //   { id: 2, title: "Build with AI Summit", category: "Technology", month: "Feb", day: "03", place: "Convention Centre", price: "From ₹499" },
// //   { id: 3, title: "City Cup Final", category: "Sports", month: "Feb", day: "14", place: "Central Stadium", price: "From ₹350" },
// // ];

// // const steps = [
// //   { title: "Find an event", text: "Browse by category or search by name, city or date." },
// //   { title: "Pick your tickets", text: "Choose how many you need and review the price." },
// //   { title: "Check out", text: "Pay once and see your booking in your account." },
// // ];

// // function TicketPreview() {
// //   return (
// //     <div className="relative mx-auto w-full max-w-sm">
// //       <div className="absolute -inset-6 rounded-full bg-indigo-600/25 blur-3xl" aria-hidden="true" />

// //       <div className="relative -rotate-2 rounded-3xl bg-white shadow-2xl">
// //         <div className="flex items-start gap-4 p-6">
// //           <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-indigo-600 text-white">
// //             <span className="text-xs font-medium">Jan</span>
// //             <span className="text-2xl font-extrabold leading-none">18</span>
// //           </div>
// //           <div>
// //             <p className="text-sm font-medium text-indigo-600">Concert</p>
// //             <h3 className="mt-0.5 text-xl font-bold text-slate-900">Sunset Live Sessions</h3>
// //             <p className="mt-1 text-sm text-slate-500">Riverfront Arena · 7:00 PM</p>
// //           </div>
// //         </div>

// //         {/* perforation */}
// //         <div className="relative">
// //           <div className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-slate-950" aria-hidden="true" />
// //           <div className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-slate-950" aria-hidden="true" />
// //           <div className="mx-6 border-t-2 border-dashed border-slate-200" />
// //         </div>

// //         <div className="flex items-center justify-between p-6">
// //           <div>
// //             <p className="text-xs text-slate-500">Tickets from</p>
// //             <p className="text-xl font-extrabold text-slate-900">₹799</p>
// //           </div>
// //           <span className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">
// //             Book now
// //           </span>
// //         </div>
// //       </div>

// //       <div className="absolute -bottom-5 -right-2 rounded-2xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-xl">
// //         Booking confirmed ✓
// //       </div>
// //     </div>
// //   );
// // }

// // function Home() {
// //   const { user, isAuthenticated } = useAuth();
// //   const navigate = useNavigate();
// //   const [query, setQuery] = useState("");

// //   const displayName =
// //     user?.name || user?.username || user?.firstName || user?.email?.split("@")[0] || "there";

// //   const handleSearch = (e) => {
// //     e.preventDefault();
// //     const q = query.trim();
// //     navigate(q ? `/events?search=${encodeURIComponent(q)}` : "/events");
// //   };

// //   return (
// //     <div className="min-h-screen bg-white text-slate-900">
// //       <Navbar />

// //       <main>
// //         {/* HERO */}
// //         <section className="overflow-hidden bg-slate-950">
// //           <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
// //             <div>
// //               {isAuthenticated ? (
// //                 <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
// //                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
// //                   Signed in as {displayName}
// //                 </p>
// //               ) : (
// //                 <p className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-300">
// //                   Discover, book and attend
// //                 </p>
// //               )}

// //               <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
// //                 {isAuthenticated
// //                   ? `Welcome back, ${displayName}.`
// //                   : "Book tickets for the events you love."}
// //               </h1>

// //               <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
// //                 {isAuthenticated
// //                   ? "Pick up where you left off. Find something new to attend or review the events you have booked."
// //                   : "Browse concerts, tech talks, sports and theatre in one place, and book in a few clicks."}
// //               </p>

// //               {/* Search */}
// //               <form
// //                 onSubmit={handleSearch}
// //                 role="search"
// //                 className="mt-8 flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-2 shadow-xl sm:flex-row"
// //               >
// //                 <label htmlFor="home-search" className="sr-only">
// //                   Search events
// //                 </label>
// //                 <input
// //                   id="home-search"
// //                   type="text"
// //                   value={query}
// //                   onChange={(e) => setQuery(e.target.value)}
// //                   placeholder="Search events, artists or cities"
// //                   className="min-w-0 flex-1 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500"
// //                 />
// //                 <button
// //                   type="submit"
// //                   className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300"
// //                 >
// //                   Search
// //                 </button>
// //               </form>

// //               <div className="mt-6 flex flex-wrap items-center gap-3">
// //                 <Link
// //                   to="/events"
// //                   className="rounded-xl border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
// //                 >
// //                   Browse all events
// //                 </Link>
// //                 {!isAuthenticated && (
// //                   <Link
// //                     to="/signup"
// //                     className="px-2 py-2.5 text-sm font-semibold text-indigo-300 underline-offset-4 transition hover:text-white hover:underline"
// //                   >
// //                     Create a free account
// //                   </Link>
// //                 )}
// //               </div>
// //             </div>

// //             <TicketPreview />
// //           </div>
// //         </section>

// //         {/* TRUST STRIP */}
// //         <section className="border-b border-slate-200 bg-white">
// //           <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 text-center sm:grid-cols-3 sm:text-left">
// //             {[
// //               { title: "Easy booking", text: "Reserve in a few clicks" },
// //               { title: "Secure account", text: "Your bookings stay private" },
// //               { title: "Simple checkout", text: "No complicated steps" },
// //             ].map((item) => (
// //               <div key={item.title} className="flex items-center justify-center gap-3 sm:justify-start">
// //                 <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
// //                   ✓
// //                 </span>
// //                 <div>
// //                   <p className="font-semibold text-slate-900">{item.title}</p>
// //                   <p className="text-sm text-slate-500">{item.text}</p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </section>

// //         {/* CATEGORIES */}
// //         <section id="categories" className="bg-slate-50 px-5 py-20">
// //           <div className="mx-auto max-w-7xl">
// //             <div className="flex flex-wrap items-end justify-between gap-4">
// //               <div>
// //                 <h2 className="text-3xl font-extrabold text-slate-900">Browse by category</h2>
// //                 <p className="mt-2 max-w-xl text-slate-600">
// //                   Choose what you are in the mood for and see what is on.
// //                 </p>
// //               </div>
// //               <Link to="/events" className="font-semibold text-indigo-600 hover:text-indigo-500">
// //                 View all events
// //               </Link>
// //             </div>

// //             <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
// //               {categories.map((c) => (
// //                 <Link
// //                   key={c.name}
// //                   to={`/events?category=${encodeURIComponent(c.name)}`}
// //                   className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
// //                 >
// //                   <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl font-bold ${c.tint}`}>
// //                     {c.symbol}
// //                   </div>
// //                   <h3 className="mt-5 text-lg font-bold text-slate-900">{c.name}</h3>
// //                   <p className="mt-1 text-sm leading-6 text-slate-500">{c.description}</p>
// //                   <p className="mt-4 text-sm font-semibold text-indigo-600 group-hover:underline">
// //                     See events
// //                   </p>
// //                 </Link>
// //               ))}
// //             </div>
// //           </div>
// //         </section>

// //         {/* UPCOMING (sample) */}
// //         <section id="events" className="px-5 py-20">
// //           <div className="mx-auto max-w-7xl">
// //             <h2 className="text-3xl font-extrabold text-slate-900">Coming up</h2>
// //             <p className="mt-2 text-slate-600">
// //               A preview of upcoming events. Live listings will replace these once the events API is connected.
// //             </p>

// //             <div className="mt-10 grid gap-6 md:grid-cols-3">
// //               {sampleEvents.map((e) => (
// //                 <article
// //                   key={e.id}
// //                   className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
// //                 >
// //                   <div className="flex h-36 items-end bg-gradient-to-br from-indigo-500 to-violet-700 p-5">
// //                     <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-indigo-700">
// //                       {e.category}
// //                     </span>
// //                   </div>
// //                   <div className="flex flex-1 gap-4 p-5">
// //                     <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-slate-100 text-slate-900">
// //                       <span className="text-xs font-medium text-slate-500">{e.month}</span>
// //                       <span className="text-xl font-extrabold leading-none">{e.day}</span>
// //                     </div>
// //                     <div className="flex-1">
// //                       <h3 className="font-bold text-slate-900">{e.title}</h3>
// //                       <p className="mt-1 text-sm text-slate-500">{e.place}</p>
// //                       <div className="mt-4 flex items-center justify-between">
// //                         <span className="text-sm font-semibold text-slate-900">{e.price}</span>
// //                         <Link
// //                           to="/events"
// //                           className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
// //                         >
// //                           {isAuthenticated ? "Book tickets" : "View details"}
// //                         </Link>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </article>
// //               ))}
// //             </div>
// //           </div>
// //         </section>

// //         {/* HOW IT WORKS */}
// //         <section id="how-it-works" className="bg-slate-50 px-5 py-20">
// //           <div className="mx-auto max-w-5xl">
// //             <h2 className="text-center text-3xl font-extrabold text-slate-900">
// //               Book in three steps
// //             </h2>
// //             <ol className="mt-12 grid gap-8 md:grid-cols-3">
// //               {steps.map((s, i) => (
// //                 <li key={s.title} className="text-center">
// //                   <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">
// //                     {i + 1}
// //                   </span>
// //                   <h3 className="mt-5 text-lg font-bold text-slate-900">{s.title}</h3>
// //                   <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">{s.text}</p>
// //                 </li>
// //               ))}
// //             </ol>
// //           </div>
// //         </section>

// //         {/* CTA */}
// //         <section id="about" className="px-5 py-20">
// //           <div className="mx-auto max-w-4xl rounded-3xl bg-slate-950 px-7 py-14 text-center sm:px-12">
// //             {isAuthenticated ? (
// //               <>
// //                 <h2 className="text-3xl font-extrabold text-white">Looking for something to do?</h2>
// //                 <p className="mx-auto mt-4 max-w-xl text-slate-300">
// //                   Explore new events and book your next ticket.
// //                 </p>
// //                 <Link
// //                   to="/events"
// //                   className="mt-8 inline-flex rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white transition hover:bg-indigo-500"
// //                 >
// //                   Explore events
// //                 </Link>
// //               </>
// //             ) : (
// //               <>
// //                 <h2 className="text-3xl font-extrabold text-white">Create your free account</h2>
// //                 <p className="mx-auto mt-4 max-w-xl text-slate-300">
// //                   Sign up to book tickets and keep all your reservations in one place.
// //                 </p>
// //                 <div className="mt-8 flex flex-wrap justify-center gap-4">
// //                   <Link
// //                     to="/signup"
// //                     className="rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white transition hover:bg-indigo-500"
// //                   >
// //                     Sign up
// //                   </Link>
// //                   <Link
// //                     to="/login"
// //                     className="rounded-xl border border-slate-600 px-7 py-3.5 font-bold text-white transition hover:border-white hover:bg-white/10"
// //                   >
// //                     Log in
// //                   </Link>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </section>
// //       </main>

// //       <footer className="border-t border-slate-200 px-5 py-7 text-center text-sm text-slate-500">
// //         © {new Date().getFullYear()} Evently. All rights reserved.
// //       </footer>
// //     </div>
// //   );
// // }

// // export default Home;








// // Save as: src/pages/Home.jsx
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { useAuth } from "../context/AuthContext";
// import { CategoryImage, categoryKeys, categoryMeta } from "../utils/eventCategories";

// const steps = [
//   { title: "Find an event", text: "Browse by category or search by name or venue." },
//   { title: "Pick your tickets", text: "Choose how many tickets you need and review the price." },
//   { title: "Check out", text: "Confirm your booking and find it in your account." },
// ];

// function Home() {
//   const { user, isAuthenticated } = useAuth();
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");

//   const displayName =
//     user?.name || user?.username || user?.firstName || user?.email?.split("@")[0] || "there";

//   const handleSearch = (e) => {
//     e.preventDefault();
//     const q = query.trim();
//     navigate(q ? `/events?search=${encodeURIComponent(q)}` : "/events");
//   };

//   return (
//     <div className="min-h-screen bg-white text-slate-900">
//       <Navbar />

//       <main>
//         {/* HERO */}
//         <section className="overflow-hidden bg-slate-950">
//           <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
//             <div>
//               {isAuthenticated ? (
//                 <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
//                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                   Signed in as {displayName}
//                 </p>
//               ) : (
//                 <p className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-300">
//                   Discover, book and attend
//                 </p>
//               )}

//               <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
//                 {isAuthenticated
//                   ? `Welcome back, ${displayName}.`
//                   : "Book tickets for the events you love."}
//               </h1>

//               <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
//                 {isAuthenticated
//                   ? "Find something new to attend and book your tickets in a few clicks."
//                   : "Concerts, conferences, sports, theatre and more in one place. Sign up and book in a few clicks."}
//               </p>

//               <form
//                 onSubmit={handleSearch}
//                 role="search"
//                 className="mt-8 flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-2 shadow-xl sm:flex-row"
//               >
//                 <label htmlFor="home-search" className="sr-only">
//                   Search events
//                 </label>
//                 <input
//                   id="home-search"
//                   type="text"
//                   value={query}
//                   onChange={(e) => setQuery(e.target.value)}
//                   placeholder="Search by event name or venue"
//                   className="min-w-0 flex-1 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//                 <button
//                   type="submit"
//                   className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                 >
//                   Search
//                 </button>
//               </form>

//               <div className="mt-6 flex flex-wrap items-center gap-3">
//                 <Link
//                   to="/events"
//                   className="rounded-xl border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
//                 >
//                   Browse all events
//                 </Link>
//                 {!isAuthenticated && (
//                   <Link
//                     to="/signup"
//                     className="px-2 py-2.5 text-sm font-semibold text-indigo-300 underline-offset-4 transition hover:text-white hover:underline"
//                   >
//                     Create a free account
//                   </Link>
//                 )}
//               </div>
//             </div>

//             {/* Photo collage */}
//             <div className="relative grid grid-cols-2 gap-4">
//               <div className="absolute -inset-6 rounded-full bg-indigo-600/20 blur-3xl" aria-hidden="true" />
//               <CategoryImage category="CONCERT" className="relative h-56 rounded-3xl shadow-2xl sm:h-72">
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
//                 <span className="absolute bottom-4 left-4 text-lg font-bold text-white">Concerts</span>
//               </CategoryImage>
//               <CategoryImage category="SPORTS" className="relative mt-8 h-56 rounded-3xl shadow-2xl sm:h-72">
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
//                 <span className="absolute bottom-4 left-4 text-lg font-bold text-white">Sports</span>
//               </CategoryImage>
//               <CategoryImage category="CONFERENCE" className="relative -mt-4 h-40 rounded-3xl shadow-2xl sm:h-52">
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
//                 <span className="absolute bottom-4 left-4 text-lg font-bold text-white">Conferences</span>
//               </CategoryImage>
//               <CategoryImage category="THEATRE" className="relative mt-4 h-40 rounded-3xl shadow-2xl sm:h-52">
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
//                 <span className="absolute bottom-4 left-4 text-lg font-bold text-white">Theatre</span>
//               </CategoryImage>
//             </div>
//           </div>
//         </section>

//         {/* CATEGORIES */}
//         <section id="categories" className="bg-slate-50 px-5 py-20">
//           <div className="mx-auto max-w-7xl">
//             <div className="flex flex-wrap items-end justify-between gap-4">
//               <div>
//                 <h2 className="text-3xl font-extrabold text-slate-900">Browse by category</h2>
//                 <p className="mt-2 max-w-xl text-slate-600">
//                   Pick the kind of event you are in the mood for.
//                 </p>
//               </div>
//               <Link to="/events" className="font-semibold text-indigo-600 hover:text-indigo-500">
//                 View all events
//               </Link>
//             </div>

//             <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//               {categoryKeys.map((key) => {
//                 const c = categoryMeta[key];
//                 return (
//                   <Link
//                     key={key}
//                     to={`/events?category=${key}`}
//                     className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                   >
//                     <CategoryImage category={key} className="h-44">
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition group-hover:from-black/70" />
//                     </CategoryImage>
//                     <div className="flex items-center justify-between gap-3 p-5">
//                       <div>
//                         <h3 className="text-lg font-bold text-slate-900">{c.label}</h3>
//                         <p className="mt-1 text-sm text-slate-500">{c.description}</p>
//                       </div>
//                       <span className="shrink-0 text-sm font-semibold text-indigo-600 group-hover:underline">
//                         See events
//                       </span>
//                     </div>
//                   </Link>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* HOW IT WORKS */}
//         <section id="how-it-works" className="px-5 py-20">
//           <div className="mx-auto max-w-5xl">
//             <h2 className="text-center text-3xl font-extrabold text-slate-900">Book in three steps</h2>
//             <ol className="mt-12 grid gap-8 md:grid-cols-3">
//               {steps.map((s, i) => (
//                 <li key={s.title} className="text-center">
//                   <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">
//                     {i + 1}
//                   </span>
//                   <h3 className="mt-5 text-lg font-bold text-slate-900">{s.title}</h3>
//                   <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">{s.text}</p>
//                 </li>
//               ))}
//             </ol>
//           </div>
//         </section>

//         {/* CTA */}
//         <section id="about" className="px-5 pb-20">
//           <div className="mx-auto max-w-4xl rounded-3xl bg-slate-950 px-7 py-14 text-center sm:px-12">
//             {isAuthenticated ? (
//               <>
//                 <h2 className="text-3xl font-extrabold text-white">Looking for something to do?</h2>
//                 <p className="mx-auto mt-4 max-w-xl text-slate-300">
//                   See what is on and book your next ticket.
//                 </p>
//                 <Link
//                   to="/events"
//                   className="mt-8 inline-flex rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white transition hover:bg-indigo-500"
//                 >
//                   Explore events
//                 </Link>
//               </>
//             ) : (
//               <>
//                 <h2 className="text-3xl font-extrabold text-white">Create your free account</h2>
//                 <p className="mx-auto mt-4 max-w-xl text-slate-300">
//                   Sign up to book tickets and keep all your bookings in one place.
//                 </p>
//                 <div className="mt-8 flex flex-wrap justify-center gap-4">
//                   <Link
//                     to="/signup"
//                     className="rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white transition hover:bg-indigo-500"
//                   >
//                     Sign up
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="rounded-xl border border-slate-600 px-7 py-3.5 font-bold text-white transition hover:border-white hover:bg-white/10"
//                   >
//                     Log in
//                   </Link>
//                 </div>
//               </>
//             )}
//           </div>
//         </section>
//       </main>

//       <footer className="border-t border-slate-200 px-5 py-7 text-center text-sm text-slate-500">
//         © {new Date().getFullYear()} Evently. All rights reserved.
//       </footer>
//     </div>
//   );
// }

// export default Home;






// Save as: src/pages/Home.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import FeaturesSection from "../components/FeaturesSection";
import { CategoryImage, categoryKeys, categoryMeta } from "../utils/eventCategories";

const steps = [
  { title: "Find an event", text: "Browse by category or search by name or venue." },
  { title: "Pick your tickets", text: "Choose how many tickets you need and review the price." },
  { title: "Check out", text: "Confirm your booking and find it in your account." },
];

function Home() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const displayName =
    user?.name || user?.username || user?.firstName || user?.email?.split("@")[0] || "there";

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/events?search=${encodeURIComponent(q)}` : "/events");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="overflow-hidden bg-slate-950">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
            <div>
              {isAuthenticated ? (
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Signed in as {displayName}
                </p>
              ) : (
                <p className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-300">
                  Discover, book and attend
                </p>
              )}

              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {isAuthenticated
                  ? `Welcome back, ${displayName}.`
                  : "Book tickets for the events you love."}
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
                {isAuthenticated
                  ? "Find something new to attend and book your tickets in a few clicks."
                  : "Concerts, conferences, sports, theatre and more in one place. Sign up and book in a few clicks."}
              </p>

              <form
                onSubmit={handleSearch}
                role="search"
                className="mt-8 flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-2 shadow-xl sm:flex-row"
              >
                <label htmlFor="home-search" className="sr-only">
                  Search events
                </label>
                <input
                  id="home-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by event name or venue"
                  className="min-w-0 flex-1 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                >
                  Search
                </button>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/events"
                  className="rounded-xl border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  Browse all events
                </Link>
                {!isAuthenticated && (
                  <Link
                    to="/signup"
                    className="px-2 py-2.5 text-sm font-semibold text-indigo-300 underline-offset-4 transition hover:text-white hover:underline"
                  >
                    Create a free account
                  </Link>
                )}
              </div>
            </div>

            {/* Photo collage */}
            <div className="relative grid grid-cols-2 gap-4">
              <div className="absolute -inset-6 rounded-full bg-indigo-600/20 blur-3xl" aria-hidden="true" />
              <CategoryImage category="CONCERT" className="relative h-56 rounded-3xl shadow-2xl sm:h-72">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-4 left-4 text-lg font-bold text-white">Concerts</span>
              </CategoryImage>
              <CategoryImage category="SPORTS" className="relative mt-8 h-56 rounded-3xl shadow-2xl sm:h-72">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-4 left-4 text-lg font-bold text-white">Sports</span>
              </CategoryImage>
              <CategoryImage category="CONFERENCE" className="relative -mt-4 h-40 rounded-3xl shadow-2xl sm:h-52">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-4 left-4 text-lg font-bold text-white">Conferences</span>
              </CategoryImage>
              <CategoryImage category="THEATRE" className="relative mt-4 h-40 rounded-3xl shadow-2xl sm:h-52">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-4 left-4 text-lg font-bold text-white">Theatre</span>
              </CategoryImage>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section id="categories" className="bg-slate-50 px-5 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900">Browse by category</h2>
                <p className="mt-2 max-w-xl text-slate-600">
                  Pick the kind of event you are in the mood for.
                </p>
              </div>
              <Link to="/events" className="font-semibold text-indigo-600 hover:text-indigo-500">
                View all events
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categoryKeys.map((key) => {
                const c = categoryMeta[key];
                return (
                  <Link
                    key={key}
                    to={`/events?category=${key}`}
                    className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <CategoryImage category={key} className="h-44">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition group-hover:from-black/70" />
                    </CategoryImage>
                    <div className="flex items-center justify-between gap-3 p-5">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{c.label}</h3>
                        <p className="mt-1 text-sm text-slate-500">{c.description}</p>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-indigo-600 group-hover:underline">
                        See events
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <FeaturesSection />

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="bg-slate-50 px-5 py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-3xl font-extrabold text-slate-900">Book in three steps</h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section id="about" className="px-5 py-20">
          <div className="mx-auto max-w-4xl rounded-3xl bg-slate-950 px-7 py-14 text-center sm:px-12">
            {isAuthenticated ? (
              <>
                <h2 className="text-3xl font-extrabold text-white">Looking for something to do?</h2>
                <p className="mx-auto mt-4 max-w-xl text-slate-300">
                  See what is on and book your next ticket.
                </p>
                <Link
                  to="/events"
                  className="mt-8 inline-flex rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white transition hover:bg-indigo-500"
                >
                  Explore events
                </Link>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-extrabold text-white">Create your free account</h2>
                <p className="mx-auto mt-4 max-w-xl text-slate-300">
                  Sign up to book tickets and keep all your bookings in one place.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link
                    to="/signup"
                    className="rounded-xl bg-indigo-600 px-7 py-3.5 font-bold text-white transition hover:bg-indigo-500"
                  >
                    Sign up
                  </Link>
                  <Link
                    to="/login"
                    className="rounded-xl border border-slate-600 px-7 py-3.5 font-bold text-white transition hover:border-white hover:bg-white/10"
                  >
                    Log in
                  </Link>
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 px-5 py-7 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Evently. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;