import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-800 bg-zinc-950 px-6 py-4">
      <div className="mx-auto flex max-w-4xl items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-white">
          FreshKeep
        </Link>
        <div className="flex gap-6 text-sm font-medium text-zinc-300">
          <Link href="/" className="transition hover:text-emerald-400">
            Storage Rules
          </Link>
          <Link href="/shelf-life" className="transition hover:text-emerald-400">
            Leftover Shelf Life
          </Link>
        </div>
      </div>
    </nav>
  );
}
