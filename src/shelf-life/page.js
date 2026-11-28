import FoodCard from "@/components/FoodCard";

export default function ShelfLifePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Food Safety Timelines
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          How Long Fridge Foods Stay Safe
        </h1>
        <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Follow the 2-hour rule: refrigerate cooked meals within two hours of
          cooking, and use these timelines to avoid foodborne illness.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <FoodCard
          title="Cooked White or Brown Rice"
          location="Airtight Fridge Container"
          timeframe="3–4 Days"
          image="/images/rice.svg"
          tip="Never leave cooked rice at room temperature overnight. Cool it quickly in shallow containers and reheat until steaming hot before eating."
        />
        <FoodCard
          title="Cooked Chicken, Pork & Beef"
          location="Refrigerator"
          timeframe="3–4 Days"
          image="/images/meat.svg"
          tip="Store leftover meats at 4°C (40°F) or below. If you will not finish them within four days, freeze portions immediately for up to 3 months."
        />
        <FoodCard
          title="Opened Milk & Dairy"
          location="Main Fridge Shelf"
          timeframe="5–7 Days"
          image="/images/milk.svg"
          tip="Avoid storing milk on the fridge door, where temperatures fluctuate every time the door opens. Keep it toward the back where it stays coldest."
        />
        <FoodCard
          title="Prepared Soups & Stews"
          location="Fridge or Freezer"
          timeframe="3–4 Days (Fridge)"
          image="/images/soup.svg"
          tip="Divide large pots of soup into smaller containers before refrigerating so the center cools down rapidly instead of sitting in the bacterial danger zone."
        />
      </section>
    </div>
  );
}