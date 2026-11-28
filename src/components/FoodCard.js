export default function FoodCard({ title, location, timeframe, tip, image }) {
  const isFridge =
    location.toLowerCase().includes("fridge") ||
    location.toLowerCase().includes("refrigerator");

  const badgeStyle = isFridge
    ? "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-400"
    : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400";

  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      {image && (
        <div className="h-40 w-full overflow-hidden border-b border-zinc-100 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${badgeStyle}`}>
            {location}
          </span>
          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            {timeframe}
          </span>
        </div>
        <h2 className="mt-3 text-lg font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
          {title}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {tip}
        </p>
      </div>
    </article>
  );
}