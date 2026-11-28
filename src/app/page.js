"use client";

import { useState } from "react";
import FoodCard from "@/components/FoodCard";

const STORAGE_ITEMS = [
  {
    title: "Whole Tomatoes",
    category: "Pantry",
    location: "Pantry / Counter",
    timeframe: "Up to 5 Days",
    image: "/images/tomatoes.jpg",
    tip: "Cold refrigerator air breaks down tomato cell walls, turning them mealy and dulling their flavor. Store stem-side down at room temperature.",
  },
  {
    title: "Potatoes & Onions",
    category: "Pantry",
    location: "Cool, Dark Pantry",
    timeframe: "2–4 Weeks",
    image: "/images/potatoes-onions.jpg",
    tip: "Fridge temperatures convert potato starch into sugar too quickly. Keep them in ventilated baskets—and store onions separately so neither sprouts early.",
  },
  {
    title: "Sliced Loaf Bread",
    category: "Pantry",
    location: "Pantry or Freezer",
    timeframe: "3–5 Days (Pantry)",
    image: "/images/bread.jpg",
    tip: "Putting bread in the fridge draws out moisture and makes it go stale three times faster. Keep daily slices in a sealed bag on the counter, or freeze extras.",
  },
  {
    title: "Opened Condiments & Eggs",
    category: "Fridge",
    location: "Refrigerator",
    timeframe: "1–2 Months",
    image: "/images/condiments-eggs.jpg",
    tip: "While sealed sauces stay safe in the pantry, opened mayo, ketchup, and soy sauce keep peak quality in the fridge. Store eggs in their original carton on a middle shelf.",
  },
];

export default function HomePage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const visibleItems = STORAGE_ITEMS.filter((item) => {
    const matchesCategory = filter === "All" || item.category === filter;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.tip.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Fridge vs. Pantry Guide
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Where Everyday Groceries Actually Belong
        </h1>
        <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          This website helps students and home cooks prevent premature food
          spoilage and reduce grocery waste by explaining where everyday foods
          belong and how long leftovers stay safe to eat.
        </p>
      </header>

      <div className="grid grid-cols-3 gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-center text-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <span className="block font-semibold text-amber-600 dark:text-amber-400">
            Pantry Zone
          </span>
          <span className="text-zinc-500 dark:text-zinc-400">10°C – 21°C (Cool & Dry)</span>
        </div>
        <div className="border-x border-zinc-200 dark:border-zinc-800">
          <span className="block font-semibold text-sky-600 dark:text-sky-400">
            Fridge Zone
          </span>
          <span className="text-zinc-500 dark:text-zinc-400">4°C (40°F) or Below</span>
        </div>
        <div>
          <span className="block font-semibold text-emerald-600 dark:text-emerald-400">
            Freezer Zone
          </span>
          <span className="text-zinc-500 dark:text-zinc-400">-18°C (0°F) or Below</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {["All", "Pantry", "Fridge"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                filter === tab
                  ? "bg-emerald-600 text-white"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search food item..."
          className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-none sm:w-64 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      {visibleItems.length > 0 ? (
        <section className="grid gap-6 md:grid-cols-2">
          {visibleItems.map((item) => (
            <FoodCard key={item.title} {...item} />
          ))}
        </section>
      ) : (
        <p className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          No matching food items found. Try clearing your search or filter.
        </p>
      )}
    </div>
  );
}