
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <section className="overflow-hidden bg-slate-950">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:py-32">
            <div>
              <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm font-medium text-indigo-300">
                Discover. Book. Experience.
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Your next great
                <span className="block text-indigo-400">experience starts here.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Find exciting events, explore unforgettable experiences, and
                book your tickets with just a few clicks.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#events"
                  className="rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-indigo-500"
                >
                  Explore Events
                </a>
                <Link
                  to="/signup"
                  className="rounded-xl border border-slate-600 px-7 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  Create Account
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-10">
                <div>
                  <p className="text-2xl font-bold text-white">Easy</p>
                  <p className="mt-1 text-sm text-slate-400">Online booking</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">Secure</p>
                  <p className="mt-1 text-sm text-slate-400">Account access</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">Fast</p>
                  <p className="mt-1 text-sm text-slate-400">Simple checkout</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-5 rounded-full bg-indigo-600/20 blur-3xl" />
              <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500 to-violet-800 p-8 shadow-2xl sm:p-12">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-sm">
                  <p className="text-sm font-semibold uppercase tracking-widest text-indigo-100">
                    Make memories
                  </p>
                  <h2 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                    Moments worth showing up for.
                  </h2>
                  <p className="mt-5 leading-7 text-indigo-100">
                    Music, technology, sports, theatre and more — find
                    something you love.
                  </p>
                  <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-5">
                    <span className="text-sm text-indigo-100">Your event journey</span>
                    <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-indigo-700">
                      Starts now
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="events" className="bg-slate-50 px-5 py-24">
          <div className="mx-auto max-w-7xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Explore experiences
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Find events you'll love
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Discover events across different categories. Sign in to book
              tickets and manage your reservations.
            </p>

            <div className="mt-12 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Concerts", description: "Live music and performances", symbol: "♫" },
                { name: "Technology", description: "Conferences and tech events", symbol: "⌘" },
                { name: "Sports", description: "Games and sporting events", symbol: "⚽" },
                { name: "Theatre", description: "Drama and live entertainment", symbol: "✦" },
              ].map((category) => (
                <div key={category.name} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl font-bold text-indigo-600">
                    {category.symbol}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">{category.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{category.description}</p>
                </div>
              ))}
            </div>

            <p className="mt-10 text-sm text-slate-500">
              Event listings will appear here once we connect the events API.
            </p>
          </div>
        </section>

        <section id="about" className="px-5 py-20">
          <div className="mx-auto max-w-4xl rounded-3xl bg-indigo-600 px-7 py-12 text-center sm:px-12">
            <h2 className="text-3xl font-extrabold text-white">
              Ready to discover your next event?
            </h2>
            <p className="mt-4 text-indigo-100">
              Create your account and start exploring experiences.
            </p>
            <Link to="/signup" className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 font-bold text-indigo-700 transition hover:bg-indigo-50">
              Get Started
            </Link>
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
