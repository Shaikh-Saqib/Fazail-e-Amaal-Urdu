# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains an Urdu Book Reader web application.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Urdu Book Reader (`artifacts/urdu-reader`)
- **Type**: react-vite
- **Preview path**: `/`
- **Description**: A professional web-based Urdu book reader with full RTL support
- **Pages**:
  - `/` — Home page listing all chapters
  - `/chapter/:id` — Sections list for selected chapter
  - `/chapter/:id/section/:sectionId` — Full content reader page
- **Features**:
  - Full RTL (right-to-left) Urdu text rendering using Noto Naskh Arabic font
  - Dark mode toggle
  - Font size controls (small/medium/large)
  - Previous/Next section navigation
  - Sample JSON data included in `src/data/sample-book.json`
  - Emerald color scheme (#064E3B)
  - Cream background (#FFFBF7)
  - Responsive design
- **Key files**:
  - `src/App.tsx` — Router setup
  - `src/context/BookContext.tsx` — Book state & preferences
  - `src/data/sample-book.json` — Sample Urdu book data
  - `src/pages/HomePage.tsx` — Chapter list
  - `src/pages/ChapterPage.tsx` — Section list
  - `src/pages/ReaderPage.tsx` — Content reader
  - `src/types/book.ts` — TypeScript types

### API Server (`artifacts/api-server`)
- **Type**: Express API
- **Preview path**: `/api`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/urdu-reader run dev` — run Urdu Reader locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
