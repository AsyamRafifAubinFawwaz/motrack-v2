# ARCHITECTURE.md — MoTrack Web (React + TypeScript)

## Stack & Library
```bash
npm create vite@latest motrack-web -- --template react-ts
cd motrack-web
npm install react-router-dom lucide-react framer-motion html-to-image jspdf tailwindcss @tailwindcss/vite
```
- `react-router-dom` v7: Routing (`/`, `/cafe`, `/invoice`).
- `lucide-react`: Ikon UI seragam.
- `framer-motion`: Animasi halus (`MotionReveal` saat scroll + efek floating pelan Si Mo).
- `html-to-image` + `jspdf`: Export Invoice A4 ke PDF resolusi tinggi (`pixelRatio: 2`).
- **Tanpa Redux boilerplate & tanpa `html2canvas`.**

## `vercel.json`
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

## Struktur Folder
```text
src/
├── assets/
│   ├── logo-motrack.png
│   ├── mo-hero.png
│   ├── mo-peek.png
│   └── portfolio/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        # Sticky, transparan di top, solid putih saat scroll > 40px, offset 85px
│   │   ├── Footer.tsx        # Background brand-darkest (#111235)
│   │   └── FloatingWA.tsx    # Tombol WhatsApp melayang pojok kanan bawah
│   └── ui/
│       ├── PricingCard.tsx   # Reusable untuk Website, Copywriting, Cafe, Kelas Koding
│       ├── SectionHeader.tsx
│       └── MotionReveal.tsx
├── data/
│   ├── navigation.ts
│   ├── services.ts
│   ├── pricing.ts
│   └── portfolio.ts
├── pages/
│   ├── LandingPage/
│   │   ├── index.tsx
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── StatsBar.tsx
│   │       ├── Workflow.tsx
│   │       ├── Services.tsx
│   │       ├── Portfolio.tsx
│   │       ├── Pricing.tsx   # Tab Switcher: Website | Copywriting | Kelas Koding
│   │       ├── Addons.tsx
│   │       └── ClosingCTA.tsx
│   ├── CafePage/
│   │   └── index.tsx
│   └── InvoicePage/
│       ├── index.tsx
│       ├── components/
│       │   ├── InvoiceForm.tsx
│       │   └── InvoicePreview.tsx
│       └── hooks/
│           └── useInvoiceExport.ts
├── types/
│   └── index.ts
├── utils/
│   ├── formatters.ts
│   └── whatsapp.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Routing
- `/` → `LandingPage`
- `/cafe` → `CafePage` (`window.scrollTo(0, 0)` saat dibuka; Navbar + 3 paket Cafe + Footer)
- `/invoice` → `InvoicePage` (tanpa Navbar/Footer, split-screen `lg:w-1/3` form sticky + `lg:w-2/3` preview A4)

## TypeScript Interfaces (`src/types/index.ts`)
```ts
export type InvoiceCategory = "WEB" | "DSN" | "CPY" | "KLS";
export type DiscountType = "none" | "percent" | "nominal";

export interface InvoiceItem {
  id: number;
  description: string;
  price: number;
  qty: number;
}

export interface InvoiceDiscount {
  type: DiscountType;
  value: number;
  label?: string;
}

export interface InvoiceData {
  sender: {
    name: string;
    address: string;
    phone: string;
    email: string;
  };
  customer: string;
  invoiceCategory: InvoiceCategory;
  invoiceDate: string;
  invoiceCounter: number;
  items: InvoiceItem[];
  discount: InvoiceDiscount;
  payment: {
    method: string;
    details: string;
    accountName: string;
    instruction: string;
  };
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  badgeVariant?: "default" | "warning";
  description: string;
  priceLabel: string;
  price: string;
  features: string[];
  featured?: boolean;
  ctaLabel: string;
  waMessage: string;
  secondaryLink?: { label: string; to: string };
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Website" | "Sistem Informasi" | "Kafe & F&B";
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
}
```