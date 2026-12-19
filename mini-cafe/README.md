# Mini Café

React + Vite + Zustand + Tailwind CSS bilan tayyorlangan kafe buyurtma sahifasi.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda terminal ko‘rsatgan manzilni oching (odatda http://localhost:5173).

## Build tekshiruvi

```bash
npm run build
```

## Asosiy Zustand funksiyalari

- `addToCart(product)` — mavjud taom bo‘lsa sonini oshiradi, bo‘lmasa savatga qo‘shadi.
- `increase(id)` — tanlangan taom sonini oshiradi.
- `decrease(id)` — sonini kamaytiradi; 0 bo‘lsa savatdan olib tashlaydi.
- `clearCart()` — savatni bo‘shatadi.

Jami miqdor va narx `Cart.jsx` ichida `reduce()` yordamida savatdagi ma’lumotlardan hisoblanadi.
