"use client";

import { useSearch } from "@/context/SearchContext";
import FoodCard from "@/components/FoodCard";

const LEFTOVER_ITEMS = [
  {
    title: "Cooked White or Brown Rice",
    location: "Airtight Fridge Container",
    timeframe: "3–4 Days",
    image: "/images/rice.jpg",
    tip: "Never leave cooked rice at room temperature overnight. Cool it quickly in shallow containers and reheat until steaming hot before eating.",
  },
  {
    title: "Cooked Chicken, Pork & Beef",
    location: "Refrigerator",
    timeframe: "3–4 Days",
    image: "/images/meat.jpg",
    tip: "Store leftover meats at 4°C (40°F) or below. If you will not finish them within four days, freeze portions immediately for up to 3 months.",
  },
  {
    title: "Opened Milk & Dairy",
    location: "Main Fridge Shelf",
    timeframe: "5–7 Days",
    image: "/images/milk.jpg",
    tip: "Avoid storing milk on the fridge door, where temperatures fluctuate every time the door opens. Keep it toward the back where it stays coldest.",
  },
  {
    title: "Prepared Soups & Stews",
    location: "Fridge or Freezer",
    timeframe: "3–4 Days (Fridge)",
    image: "/images/soup.jpg",
    tip: "Divide large pots of soup into smaller containers before refrigerating so the center cools down rapidly instead of sitting in the bacterial danger zone.",
  },
  {
    title: "Cooked Pasta & Noodles",
    location: "Airtight Fridge Container",
    timeframe: "3–4 Days",
    image: "/images/pasta.jpg",
    tip: "Refrigerate cooked pasta within two hours and store it in a shallow, airtight container. Reheat leftovers until steaming hot.",
  },
  {
    title: "Hard-Boiled Eggs",
    location: "Refrigerator",
    timeframe: "Up to 1 Week",
    image: "/images/hard-boiled-eggs.jpg",
    tip: "Keep hard-boiled eggs refrigerated in their shells when possible, and use them within one week of cooking.",
  },
  {
    title: "Leftover Pizza",
    location: "Refrigerator",
    timeframe: "3–4 Days",
    image: "/images/pizza.jpg",
    tip: "Refrigerate leftover pizza within two hours. Store slices covered and reheat only the portions you plan to eat.",
  },
  {
    title: "Prepared Salad",
    location: "Airtight Fridge Container",
    timeframe: "3–4 Days",
    image: "/images/prepared-salad.jpg",
    tip: "Refrigerate prepared salad promptly in a covered container. Keep dressing separate and discard greens that become slimy.",
  },
];

export default function ShelfLifePage() {
  const { search, setSearch } = useSearch();
  const normalizedSearch = search.trim().toLowerCase();
  const visibleItems = LEFTOVER_ITEMS.filter((item) =>
    [item.title, item.location, item.timeframe, item.tip].some((value) =>
      value.toLowerCase().includes(normalizedSearch),
    ),
  );

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-4 border-b border-zinc-200 pb-5 lg:flex-row lg:items-center lg:justify-between dark:border-zinc-800">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Food Safety Timelines
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            How Long Fridge Foods Stay Safe
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Quick timelines for storing common leftovers safely.
          </p>
        </div>
        <aside className="max-w-sm rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-500/10 dark:text-amber-200">
          <span className="font-semibold">The 2-hour rule:</span> refrigerate
          cooked food within two hours.
        </aside>
      </header>

      {visibleItems.length > 0 ? (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <FoodCard key={item.title} {...item} />
          ))}
        </section>
      ) : (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No leftover foods match “{search}”.
          </p>
          <button
            type="button"
            onClick={() => setSearch("")}
            className="mt-3 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}