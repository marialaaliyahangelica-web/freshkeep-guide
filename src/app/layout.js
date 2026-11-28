import "./globals.css";
import Navbar from "@/components/Navbar";
import { SearchProvider } from "@/context/SearchContext";

export const metadata = {
  title: "FreshKeep | Fridge vs. Pantry Food Storage Guide",
  description: "Simple Next.js informational guide on proper food storage.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-stone-50 text-zinc-900 antialiased transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
        <SearchProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
              {children}
            </main>
            <footer className="border-t border-zinc-200 px-6 py-4 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              FreshKeep · Simple guidance for storing food safely
            </footer>
          </div>
        </SearchProvider>
      </body>
    </html>
  );
}