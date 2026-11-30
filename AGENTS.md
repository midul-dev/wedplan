<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# WedPlan — Agent Guide

WedPlan is a wedding planning and vendor marketplace built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn (`base-nova` / `@base-ui/react`), and Better Auth backed by MongoDB, paired with an Express 5 + MongoDB backend (`../wedplan_server`).

## Tech Stack & Key Config
- **Framework**: Next.js `16.4.6` (App Router in `src/app/`, React Compiler enabled in `next.config.ts`, Turbopack).
- **Language**: TypeScript (`strict: true`, path alias `@/*` -> `./src/*`).
- **Styling & UI**: Tailwind CSS v4 (`src/app/globals.css`), `shadcn` (`base-nova` style in `components.json`), `@base-ui/react`, `lucide-react`, `framer-motion`, `sonner` (toast notifications; avoid `alert()`).
- **Auth & Database**: `better-auth` + `@better-auth/mongo-adapter` + `mongodb` + `jwt()` plugin (`src/lib/auth.ts`, `src/lib/auth-client.ts`).
  - Connects via `process.env.DB_URI` to the `wedplan` database (Better Auth stores users in the `user` collection).
  - Email/password auth is enabled with additional user fields:
    - `role`: `"customer" | "vendor" | "admin"` (default `"customer"`, `input: true`).
    - `businessName`: optional string for vendors (`input: true`).
    - `vendorTier`: `"free" | "premium"` (default `"free"`, `input: false` — upgraded server-side via Stripe).
  - Blocked users (`isBlocked: true`) are prevented from creating sessions via `databaseHooks.session.create.before`.
- **Payments & Vendor Tiers**:
  - Free vendors can publish up to **3 services** (enforced both in `AddServiceForm` / `vendor/add-service` and in `wedplan_server` `POST /api/service`).
  - Upgrading to **Premium** is a **one-time Stripe Checkout payment** (`$49.00 USD`, `mode: "payment"`) unlocking unlimited service listings.
  - Verified on `/payment-success?session_id=...` via `GET /api/payments/verify-session` and via Stripe webhook `POST /api/payments/webhook`.
- **Brand Assets**: Logo at `public/logo.png` (rendered by `src/components/shared/Logo.tsx`) and App Router favicon at `src/app/icon.png`.
- **Images**: `next.config.ts` allows remote images (ImgBB uploads + Unsplash).

## Repository Layout (`src/`)
- `src/app/(public)/` — Public pages: landing page, `/services`, `/services/[id]`, `/sign-in`, `/sign-up`, `/payment-success`, `/payment-cancel`.
- `src/app/dashboard/` — Role-based dashboards:
  - `customer/` — overview, `bookings/`, `profile/`.
  - `vendor/` — overview (with live slot usage), `services/`, `add-service/`, `bookings/`, `subscription/`, `profile/`.
  - `admin/` — overview (with live transactions & revenue), `services/`, `users/`, `transactions/`, `profile/`.
- `src/app/api/auth/` — Better Auth route handler.
- `src/components/` — Organized by domain:
  - `ui/` — Reusable primitives (`button`, `dialog`, `input`, `select`, `sheet`, `table`, `sonner`, etc.).
  - `shared/` — Cross-app components (`ServiceCard`, `StatCard`, `StatusBadge`, `SectionHeader`, `MotionSection`, `EmptyState`, `Logo`).
  - `layout/` — `Navbar`, `MobileNav`, `Footer`, `DashboardShell`, `DashboardSidebar`, `ProfileDropdown`.
  - `home/`, `services/`, `auth/`, `dashboard/` — Feature-specific components (`SubscriptionPlans`, `AdminTransactionsTable`, `AddServiceForm`, `ProfileSettings`, etc.).
- `src/lib/apis/` — API fetch helpers (`public-api.ts` for public endpoints, `client-api.ts` `authApiFetch` for client auth requests, `server-api.ts` `serverAuthFetch` for Server Components).
- `src/types/wedding.ts` — Core domain types & constants (`SERVICE_CATEGORIES`, `UserRole`, `VendorTier`, `IWeddingService`, `BookingRequest`, `SubscriptionTransaction`, `IUser`, `UserProfile`, `ApiResponse`).
- `src/lib/` — `auth.ts` (server), `auth-client.ts` (client), `utils.ts`.

## Common Commands
- `npm run dev` — Start Next.js dev server (`next dev`).
- `npm run build` — Production build (`next build`).
- `npm run lint` — Run ESLint (`eslint`).

## Working Conventions
- Preserve the `<!-- BEGIN:nextjs-agent-rules -->` block in this file; `next dev` regenerates it.
- Check `node_modules/next/dist/docs/` before using Next.js APIs that may have changed in Next.js 16.
- Prefer existing UI primitives in `src/components/ui/`, API helpers in `src/lib/apis/`, and shared domain types in `src/types/wedding.ts` before creating new ones.
- Keep server-only auth/DB logic (`src/lib/auth.ts`, `serverAuthFetch`) out of client components; use `src/lib/auth-client.ts` and `authApiFetch` on the client.
- Use `toast` from `@/components/ui/sonner` for user feedback; do not use `window.alert()`.
