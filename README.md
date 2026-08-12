# Uy Jihozlari

Uydagi barcha jihozlar miqdori va holatini yuritish uchun mo'ljallangan mobil ilova —
_liquid glass_ uslubidagi toza interfeys bilan.

Har bir jihoz xona, kategoriya, miqdor va holat bo'yicha kuzatiladi; ta'mir kutayotgan yoki
tugab qolayotgan narsalar alohida ogohlantirish sifatida ko'rsatiladi.

## Imkoniyatlar

- **Uy holati** — umumiy ko'rsatkichlar, kategoriyalar kesimi va "diqqat talab" qiladigan jihozlar.
- **Jihozlar ro'yxati** — xona bo'yicha filtrlanadigan ro'yxat (Oshxona, Mehmonxona, Yotoqxona,
  Hammom, Balkon), har bir yozuvda miqdor, holat belgisi va oxirgi tekshiruv sanasi.
- **Jihoz qo'shish** — yangi jihozni ro'yxatga kiritish ekrani.
- **Ogohlantirishlar** — ta'mir, profilaktika va tugab qolayotgan zaxiralar bo'yicha eslatmalar.
- **Uslub** — dizayn tizimi (ranglar, shisha effektlari, tipografika) namoyishi.

Holatlar to'rt darajada belgilanadi: `Yangi`, `Yaxshi`, `Eskirgan`, `Ta'mir kerak` — har biri
o'z rang ohangiga ega (`src/lib/inventory-data.ts`).

> Hozircha ma'lumotlar `src/lib/inventory-data.ts` faylidagi statik namunadan olinadi —
> ilova dizayn prototipi sifatida ishlaydi, backend ulanmagan.

## Texnologiyalar

| Qatlam | Tanlov |
| --- | --- |
| Framework | [TanStack Start](https://tanstack.com/start) (file-based routing) |
| UI | React 19, TypeScript |
| Stillar | Tailwind CSS v4, `tw-animate-css` |
| Komponentlar | [shadcn/ui](https://ui.shadcn.com) (Radix UI asosida) |
| Ikonkalar | lucide-react |
| Build | Vite 8 |

## Ishga tushirish

Node.js talab qilinadi ([nvm orqali o'rnatish](https://github.com/nvm-sh/nvm#installing-and-updating)).

```sh
git clone https://github.com/<username>/uyim.git
cd uyim
npm install
npm run dev
```

Dev server ishga tushgach, terminalda ko'rsatilgan manzilni oching.

### Skriptlar

| Buyruq | Vazifasi |
| --- | --- |
| `npm run dev` | Dev serverni ishga tushiradi |
| `npm run build` | Production build yig'adi |
| `npm run preview` | Yig'ilgan build'ni lokal ko'rish |
| `npm run lint` | ESLint tekshiruvi |
| `npm run format` | Prettier bilan formatlash |

## Loyiha strukturasi

```
src/
├── routes/              # File-based routing — har bir fayl bitta sahifa
│   ├── __root.tsx       # App shell (barcha sahifalarni o'raydi)
│   └── index.tsx        # Bosh sahifa `/`
├── components/
│   ├── ui/              # shadcn/ui primitivlari (button, card, dialog, ...)
│   └── uy/              # Ilovaga xos komponentlar
│       ├── app-shell.tsx    # Tab'lar orasida almashinuv + fon qatlamlari
│       ├── bottom-nav.tsx   # Pastki navigatsiya (5 ta tab)
│       ├── screens.tsx      # Dashboard, Jihozlar, Qo'shish, Ogohlik ekranlari
│       ├── style-screen.tsx # Dizayn tizimi namoyishi
│       └── glass.tsx        # Shisha (glassmorphism) qatlam komponenti
├── lib/                 # Ma'lumot modeli va yordamchi funksiyalar
├── hooks/               # React hook'lar
└── styles.css           # Tailwind konfiguratsiyasi va dizayn token'lari
```

Routing qoidalari haqida batafsil: [`src/routes/README.md`](src/routes/README.md).

## Ishlab chiqish haqida

Loyiha [Lovable](https://lovable.dev) bilan bog'langan. `main` branch'ga yuborilgan commit'lar
Lovable muharririga sinxronlanadi, shuning uchun **allaqachon push qilingan tarixni qayta yozmang**
(force push, rebase, amend, squash) — bu Lovable tomonidagi tarixni buzadi.
Batafsil: [`AGENTS.md`](AGENTS.md).
