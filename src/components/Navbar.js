"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSearch } from "@/context/SearchContext";

export default function Navbar() {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);
  const { search, setSearch } = useSearch();

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = saved === "dark";
    document.documentElement.classList.toggle("dark", prefersDark);
    setDarkMode(prefersDark);
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const linkStyle = (path) =>
    pathname === path
      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
      : "text-zinc-600 transition hover:bg-zinc-100 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-emerald-300";

  return (
    <nav className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 px-6 py-3 backdrop-blur transition-colors dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-emerald-700 dark:text-emerald-400"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M20 4c-8.5 0-14 3.8-14 10a6 6 0 0 0 6 6c6.2 0 8-7.5 8-16Z" fill="currentColor" />
            <path d="M4 21c2-5 5.5-8.5 11-11" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          FreshKeep
        </Link>

        <div className="flex items-center gap-1 text-xs font-medium sm:text-sm">
          <Link href="/" className={`rounded-full px-3 py-2 ${linkStyle("/")}`}>
            Storage Rules
          </Link>
          <Link href="/shelf-life" className={`rounded-full px-3 py-2 ${linkStyle("/shelf-life")}`}>
            Leftover Shelf Life
          </Link>
        </div>

        <label className="relative order-last w-full sm:order-none sm:w-56 lg:w-64">
          <span className="sr-only">Search food items</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4 4" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search food..."
            className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-9 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-1.5 text-lg leading-none text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            >
              ×
            </button>
          )}
        </label>

        <div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            {darkMode ? (
              <>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" strokeLinecap="round" />
                </svg>
                Light
              </>
            ) : (
              <>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                  <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Dark
              </>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}