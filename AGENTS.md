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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
