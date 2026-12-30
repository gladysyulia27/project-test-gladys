# AGENTS.md

Panduan singkat untuk developer dan AI coding assistant di repositori ini:

- **Stack**: Next.js 15 (App Router), React 19, TypeScript 5.8 (`strict` + `noUncheckedIndexedAccess`), Tailwind CSS 4.1.
- **Struktur**:
  - `src/app/` hanya untuk routing, layout, error boundary, dan komposisi Server Component.
  - `src/components/ui/` untuk komponen UI generik (`kebab-case`).
  - `src/features/<nama>/` untuk logika fitur (`queries.ts`, `schemas.ts`, `types.ts`, `components/`).
  - `src/lib/` untuk utilitas bersama (`env.ts`).
- **Server vs Client**:
  - Default Server Component. Gunakan `'use client'` hanya untuk state, effect, event handler, atau API browser.
  - Jangan impor modul `server-only` atau `zod` ke dalam komponen `'use client'`.
- **Verifikasi sebelum commit**:
  - `npm run lint`
  - `npx tsc --noEmit`
  - `npm run build`
