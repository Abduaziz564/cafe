import { Check, Minus, Plus, ShoppingBasket, Trash2 } from "lucide-react";
import useCartStore from "../store/useCartStore";

const money = (value) => `${value.toLocaleString("uz-UZ")} so‘m`;

export default function Cart() {
  const cart = useCartStore((state) => state.cart);
  const increase = useCartStore((state) => state.increase);
  const decrease = useCartStore((state) => state.decrease);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const confirmOrder = () => {
    if (cart.length === 0) return;
    window.alert("Buyurtmangiz qabul qilindi! Rahmat 😊");
    clearCart();
  };

  return (
    <aside id="cart" className="h-fit rounded-3xl border border-orange-100 bg-white p-5 soft-shadow lg:sticky lg:top-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold">Sizning buyurtmangiz</h2>
          <p className="mt-1 text-sm text-stone-500">{totalItems} ta mahsulot</p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-50 text-orange-600">
          <ShoppingBasket size={22} />
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="my-8 rounded-2xl bg-stone-50 px-4 py-8 text-center">
          <ShoppingBasket className="mx-auto text-stone-300" size={36} />
          <p className="mt-3 font-semibold text-stone-600">Savat hozircha bo‘sh</p>
          <p className="mt-1 text-sm text-stone-400">Menyudan yoqtirgan taomingizni tanlang.</p>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-3 border-b border-stone-100 pb-4">
              <img src={item.image} alt={item.name} className="h-16 w-16 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{item.name}</p>
                <p className="mt-1 text-sm text-stone-500">{money(item.price * item.quantity)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => decrease(item.id)} aria-label={`${item.name} sonini kamaytirish`} className="grid h-7 w-7 place-items-center rounded-lg bg-stone-100 hover:bg-orange-100">
                    <Minus size={14} />
                  </button>
                  <span className="w-5 text-center text-sm font-bold">{item.quantity}</span>
                  <button onClick={() => increase(item.id)} aria-label={`${item.name} sonini oshirish`} className="grid h-7 w-7 place-items-center rounded-lg bg-stone-100 hover:bg-orange-100">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 space-y-3 border-t border-dashed border-stone-200 pt-5">
        <div className="flex justify-between text-sm text-stone-500">
          <span>Jami mahsulot</span><span>{totalItems} ta</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-bold">Umumiy narx</span>
          <span className="text-xl font-black text-orange-600">{money(totalPrice)}</span>
        </div>
        <button
          onClick={confirmOrder}
          disabled={cart.length === 0}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-3.5 font-bold text-white transition hover:bg-orange-600 disabled:bg-stone-200 disabled:text-stone-400"
        >
          <Check size={18} /> Tasdiqlash
        </button>
        {cart.length > 0 && (
          <button onClick={clearCart} className="flex w-full items-center justify-center gap-2 py-2 text-sm font-semibold text-stone-400 hover:text-red-500">
            <Trash2 size={15} /> Savatni tozalash
          </button>
        )}
      </div>
    </aside>
  );
}