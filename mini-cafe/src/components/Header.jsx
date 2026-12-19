import { Coffee, ShoppingBag } from "lucide-react";
import useCartStore from "../store/useCartStore";

export default function Header() {
  const cart = useCartStore((state) => state.cart);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="border-b border-orange-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-500 text-white">
            <Coffee size={23} />
          </span>
          <span>
            <span className="block text-xl font-black tracking-tight">Mini Café</span>
            <span className="text-xs text-stone-500">Mazali tanaffus shu yerdan</span>
          </span>
        </a>
        <a href="#cart" className="relative flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600">
          <ShoppingBag size={17} />
          Savat
          <span className="grid min-h-5 min-w-5 place-items-center rounded-full bg-orange-400 px-1 text-xs text-stone-950">
            {totalItems}
          </span>
        </a>
      </div>
    </header>
  );
}