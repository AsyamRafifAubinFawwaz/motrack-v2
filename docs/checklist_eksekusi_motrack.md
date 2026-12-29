# EXECUTION_PLAN.md — Checklist Eksekusi

- [ ] 1. Init project `vite` (`react-ts`), install library (`react-router-dom`, `lucide-react`, `framer-motion`, `html-to-image`, `jspdf`, `tailwindcss`, `@tailwindcss/vite`), dan buat `vercel.json`.
- [ ] 2. Pasang token warna & component classes dari `DESIGN.md` ke `src/index.css`.
- [ ] 3. Buat `src/types/index.ts`, `src/utils/formatters.ts`, `src/utils/whatsapp.ts`, dan `src/data/*`.
- [ ] 4. Bangun komponen global: `Navbar`, `Footer`, `FloatingWA`, `PricingCard`, `MotionReveal`.
- [ ] 5. Bangun Landing Page berurutan: `Hero` (Si Mo) → `StatsBar` → `Workflow` → `Services` → `Portfolio` → `Pricing` (Tab Switcher) → `Addons` → `ClosingCTA`.
- [ ] 6. Bangun `/cafe` (auto scroll ke atas, 3 paket).
- [ ] 7. Bangun `/invoice` (tambah kategori `KLS` + fitur diskon otomatis + export PDF).
- [ ] 8. Uji responsivitas (`375px`, `768px`, `1280px`), cek semua link WA, lalu deploy ke Vercel (`motrack.web.id`).