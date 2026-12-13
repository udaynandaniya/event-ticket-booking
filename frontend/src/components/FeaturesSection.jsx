// Save as: src/components/FeaturesSection.jsx
import { useState } from "react";

// Edit this list to change what the section shows.
const featureGroups = {
  attendees: {
    label: "For attendees",
    items: [
      {
        symbol: "⌕",
        title: "Search and filter",
        text: "Find events by name, venue or code, and narrow them down by category.",
      },
      {
        symbol: "▦",
        title: "Browse by category",
        text: "Concerts, conferences, sports, theatre, workshops and more, each with its own photos.",
      },
      {
        symbol: "◔",
        title: "Availability at a glance",
        text: "See Sold out, Only a few left or Ended on every event before you click.",
      },
      {
        symbol: "✓",
        title: "Book your tickets",
        text: "Choose how many tickets you need. Your price is locked in when you book.",
      },
      {
        symbol: "☰",
        title: "Organised bookings",
        text: "Your bookings are grouped into Upcoming, Past and Cancelled.",
      },
      {
        symbol: "↺",
        title: "Cancel before it starts",
        text: "Cancel an upcoming booking and the seats go straight back to the event.",
      },
    ],
  },
  admins: {
    label: "For organisers",
    items: [
      {
        symbol: "+",
        title: "Create and edit events",
        text: "Add events with a unique code, category, dates, price and seats, and update them any time.",
      },
      {
        symbol: "⊕",
        title: "Add seats",
        text: "Open up more seats on an event in one step and see the new total first.",
      },
      {
        symbol: "☺",
        title: "See who booked",
        text: "Open any event to see each customer, their tickets, total and booking status.",
      },
      {
        symbol: "▤",
        title: "Live dashboard",
        text: "Track total events, bookings and revenue, plus events that are running low on seats.",
      },
      {
        symbol: "≡",
        title: "All bookings in one place",
        text: "Filter bookings by customer, event or status and see the totals as you filter.",
      },
      {
        symbol: "×",
        title: "Safe deleting",
        text: "Events that already have bookings are protected from being deleted.",
      },
    ],
  },
};

function FeaturesSection() {
  const [group, setGroup] = useState("attendees");
  const current = featureGroups[group];

  return (
    <section id="features" className="bg-white px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900">Everything you need to run and attend events</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Simple for attendees, and complete for the people organising the event.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <div role="tablist" aria-label="Feature groups" className="inline-flex rounded-full bg-white p-1 ring-1 ring-slate-200">
            {Object.entries(featureGroups).map(([key, g]) => {
              const active = group === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroup(key)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                    active ? "bg-indigo-600 text-white" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {current.items.map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl font-bold text-indigo-600">
                {f.symbol}
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;