import { useState } from "react";
import { ArrowDown, Clock3, MapPin, Search } from "lucide-react";
import Header from "./components/Header";
import FoodCard from "./components/FoodCard";
import Cart from "./components/Cart";
import { foods } from "./data/foods";
import useCartStore from "./store/useCartStore";

export default function App() {
  const addToCart = useCartStore((state) => state.addToCart);
  const [search, setSearch] = useState("");
  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-shell">
      <Header />
      <main className="mx-auto max-w-7xl px-5 pb-16 pt-8">
        <section className="relative overflow-hidden rounded-[2rem] bg-stone-900 px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="relative z-10 max-w-2xl">
            <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-orange-300">Fresh • Tasty • Happy</span>
            <h1 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">Mazali taomlar,<br /><span className="text-orange-400">yoqimli kayfiyat!</span></h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-stone-300 sm:text-base">Mini Café menyusidan sevimli taomingizni tanlang va buyurtmangizni bir necha bosishda rasmiylashtiring.</p>
            <a href="#menu" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-400">
              Menyuni ko‘rish <ArrowDown size={18} />
            </a>
          </div>
          <div className="pointer-events-none absolute -right-12 -top-20 h-80 w-80 rounded-full border-[38px] border-orange-500/20 sm:right-10 sm:top-[-5rem] sm:h-[28rem] sm:w-[28rem]" />
          <div className="pointer-events-none absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
        </section>

        <div className="mb-7 mt-10 flex flex-wrap items-end justify-between gap-4" id="menu">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-orange-600">Bizning menyu</p>
            <h2 className="mt-2 text-3xl font-black">Nimani tanlaysiz?</h2>
          </div>
          <label className="flex w-full items-center gap-2 rounded-xl border border-orange-100 bg-white px-4 py-3 sm:w-72">
            <Search size={18} className="text-stone-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Taom qidirish..." className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400" />
          </label>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
          <section>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredFoods.map((food) => (
                <FoodCard key={food.id} food={food} onAdd={addToCart} />
              ))}
            </div>
            {filteredFoods.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-stone-500">Bunday taom topilmadi.</p>}
          </section>
          <Cart />
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-orange-100 pt-7 text-center text-sm text-stone-400 sm:flex-row">
          <p className="font-bold text-stone-600">Mini Café</p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="flex items-center gap-1"><Clock3 size={14} /> Har kuni 09:00–22:00</span>
            <span className="flex items-center gap-1"><MapPin size={14} /> Toshkent, O‘zbekiston</span>
          </div>
          <p>© 2026 Mini Café</p>
        </footer>
      </main>
    </div>
  );
}