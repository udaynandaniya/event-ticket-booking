// Save as: src/utils/eventCategories.jsx
import { useState } from "react";

const unsplash = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

// Keys match the EventCategory enum in your Prisma schema.
// To use your own photos, put them in src/assets and replace each `image`
// with an import, e.g. import concert from "../assets/concert.jpg".
export const categoryMeta = {
  CONCERT: {
    label: "Concerts",
    description: "Live music and performances",
    image: unsplash("photo-1459749411175-04bf5292ceea"),
    gradient: "from-rose-500 to-fuchsia-700",
    badge: "bg-rose-100 text-rose-700",
  },
  CONFERENCE: {
    label: "Conferences",
    description: "Talks, summits and tech events",
    image: unsplash("photo-1540575467063-178a50c2df87"),
    gradient: "from-sky-500 to-indigo-700",
    badge: "bg-sky-100 text-sky-700",
  },
  SPORTS: {
    label: "Sports",
    description: "Matches, tournaments and runs",
    image: unsplash("photo-1461896836934-ffe607ba8211"),
    gradient: "from-emerald-500 to-teal-700",
    badge: "bg-emerald-100 text-emerald-700",
  },
  THEATRE: {
    label: "Theatre",
    description: "Drama, comedy and live shows",
    image: unsplash("photo-1503095396549-807759245b35"),
    gradient: "from-amber-500 to-red-700",
    badge: "bg-amber-100 text-amber-700",
  },
  WORKSHOP: {
    label: "Workshops",
    description: "Hands-on classes and training",
    image: unsplash("photo-1517457373958-b7bdd4587205"),
    gradient: "from-violet-500 to-purple-700",
    badge: "bg-violet-100 text-violet-700",
  },
  OTHER: {
    label: "Other",
    description: "Festivals, meetups and more",
    image: unsplash("photo-1492684223066-81342ee5ff30"),
    gradient: "from-slate-500 to-slate-800",
    badge: "bg-slate-200 text-slate-700",
  },
};

export const categoryKeys = Object.keys(categoryMeta);

export const getCategory = (key) => categoryMeta[key] || categoryMeta.OTHER;

// Shows the photo; if it fails to load, falls back to a colour gradient.
export function CategoryImage({ category, className = "", children }) {
  const meta = getCategory(category);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${meta.gradient} ${className}`}>
      {!failed && (
        <img
          src={meta.image}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {children}
    </div>
  );
}