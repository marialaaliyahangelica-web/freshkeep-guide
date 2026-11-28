import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "FreshKeep | Fridge vs. Pantry Food Storage Guide",
  description: "Simple Next.js informational guide on proper food storage.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-stone-50 text-zinc-900 antialiased transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
        <Navbar />
        <main className="mx-auto max-w-4xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}