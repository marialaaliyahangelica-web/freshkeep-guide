export default function FoodCard({ title, location, timeframe, tip }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          {location}
        </span>
        <span className="text-xs font-medium text-zinc-400">{timeframe}</span>
      </div>
      <h2 className="mt-4 text-xl font-semibold text-zinc-100">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{tip}</p>
    </div>
  );
}