import { Plus } from "lucide-react";

export default function FoodCard({ food, onAdd }) {
  return (
    <article className="food-card overflow-hidden rounded-3xl border border-orange-100 bg-white soft-shadow">
      <div className="h-48 overflow-hidden bg-orange-50">
        <img
          src={food.image}
          alt={food.name}
          className="food-image h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          {food.category}
        </span>
        <h3 className="mt-3 text-lg font-bold">{food.name}</h3>
        <p className="mt-1 min-h-10 text-sm leading-5 text-stone-500">{food.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-lg font-extrabold">{food.price.toLocaleString("uz-UZ")} so‘m</span>
          <button
            onClick={() => onAdd(food)}
            className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600 active:scale-95"
          >
            <Plus size={17} /> Qo‘shish
          </button>
        </div>
      </div>
    </article>
  );
}