import FoodCard from "@/components/FoodCard";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-zinc-800 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Fridge vs. Pantry Guide
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Where Everyday Groceries Actually Belong
        </h1>
        <p className="text-base leading-relaxed text-zinc-400">
          This website helps students and home cooks prevent premature food
          spoilage and reduce grocery waste by explaining where everyday foods
          belong and how long leftovers stay safe to eat.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <FoodCard
          title="Whole Tomatoes"
          location="Pantry / Counter"
          timeframe="Up to 5 Days"
          tip="Cold refrigerator air breaks down tomato cell walls, turning them mealy and dulling their flavor. Store stem-side down at room temperature."
        />
        <FoodCard
          title="Potatoes & Onions"
          location="Cool, Dark Pantry"
          timeframe="2–4 Weeks"
          tip="Fridge temperatures convert potato starch into sugar too quickly. Keep them in ventilated baskets—and store onions separately so neither sprouts early."
        />
        <FoodCard
          title="Sliced Loaf Bread"
          location="Pantry or Freezer"
          timeframe="3–5 Days (Pantry)"
          tip="Putting bread in the fridge draws out moisture and makes it go stale three times faster. Keep daily slices in a sealed bag on the counter, or freeze extras."
        />
        <FoodCard
          title="Opened Condiments & Eggs"
          location="Refrigerator"
          timeframe="1–2 Months"
          tip="While sealed sauces stay safe in the pantry, opened mayo, ketchup, and soy sauce keep peak quality in the fridge. Store eggs in their original carton on a middle shelf."
        />
      </section>
    </div>
  );
}