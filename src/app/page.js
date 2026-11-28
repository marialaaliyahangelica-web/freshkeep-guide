"use client";

import { useState } from "react";
import FoodCard from "@/components/FoodCard";
import { useSearch } from "@/context/SearchContext";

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
  {
    title: "Bananas",
    category: "Pantry",
    location: "Pantry / Counter",
    timeframe: "2–7 Days",
    image: "/images/bananas.jpg",
    tip: "Let bananas ripen at room temperature. Once ripe, refrigerate them to slow further ripening; the peel may darken while the fruit stays good.",
  },
  {
    title: "Avocados",
    category: "Pantry",
    location: "Pantry / Counter",
    timeframe: "2–5 Days",
    image: "/images/avocados.jpg",
    tip: "Keep firm avocados on the counter until ripe. Move ripe fruit to the refrigerator to slow softening.",
  },
  {
    title: "Fresh Mushrooms",
    category: "Fridge",
    location: "Refrigerator",
    timeframe: "3–7 Days",
    image: "/images/mushrooms.jpg",
    tip: "Store mushrooms in a paper bag in the refrigerator and wait to wash them until just before cooking.",
  },
  {
    title: "Leafy Greens",
    category: "Fridge",
    location: "Fridge Crisper",
    timeframe: "3–7 Days",
    image: "/images/leafy-greens.jpg",
    tip: "Keep leafy greens chilled and dry in the crisper drawer. Remove damaged leaves and use tender greens first.",
  },
];

export default function HomePage() {
  const [filter, setFilter] = useState("All");
  const { search } = useSearch();
  const normalizedSearch = search.trim().toLowerCase();

  const visibleItems = STORAGE_ITEMS.filter((item) => {
    const matchesCategory = filter === "All" || item.category === filter;
    const matchesSearch =
      item.title.toLowerCase().includes(normalizedSearch) ||
      item.location.toLowerCase().includes(normalizedSearch) ||
      item.tip.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-4 border-b border-zinc-200 pb-5 lg:flex-row lg:items-center lg:justify-between dark:border-zinc-800">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Fridge vs. Pantry Guide
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Where Everyday Groceries Actually Belong
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Practical storage advice to prevent food spoilage, reduce grocery
            waste, and keep everyday favorites fresh.
          </p>
        </div>

        <div className="grid shrink-0 grid-cols-3 gap-3 rounded-xl border border-zinc-200 bg-white p-3 text-center text-xs dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <span className="block font-semibold text-amber-600 dark:text-amber-400">
              Pantry
            </span>
            <span className="text-zinc-500 dark:text-zinc-400">10–21°C · Cool & dry</span>
          </div>
          <div className="border-x border-zinc-200 px-2 dark:border-zinc-800">
            <span className="block font-semibold text-sky-600 dark:text-sky-400">
              Fridge
            </span>
            <span className="text-zinc-500 dark:text-zinc-400">4°C / 40°F or below</span>
          </div>
          <div>
            <span className="block font-semibold text-emerald-600 dark:text-emerald-400">
              Freezer
            </span>
            <span className="text-zinc-500 dark:text-zinc-400">−18°C / 0°F</span>
          </div>
        </div>
      </header>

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
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400" aria-live="polite">
          Showing {visibleItems.length} of {STORAGE_ITEMS.length} items
        </p>
      </div>

      {visibleItems.length > 0 ? (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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