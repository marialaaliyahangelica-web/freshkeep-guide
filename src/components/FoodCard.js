export default function FoodCard({ title, location, timeframe, tip, image }) {
  const isFridge =
    location.toLowerCase().includes("fridge") ||
    location.toLowerCase().includes("refrigerator");

  const badgeStyle = isFridge
    ? "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-400"
    : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400";

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {image && (
        <div className="h-48 w-full overflow-hidden border-b border-zinc-100 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle}`}>
            {location}
          </span>
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {timeframe}
          </span>
        </div>
        <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {tip}
        </p>
      </div>
    </div>
  );
}