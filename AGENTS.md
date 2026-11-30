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
- **Styling, Typography & Design System**:
  - Tailwind CSS v4 (`src/app/globals.css`), `shadcn` (`base-nova` style in `components.json`), `@base-ui/react`, `lucide-react`, `framer-motion`, `sonner` (toast notifications; avoid `alert()`).
  - Fonts loaded via `next/font/google` in `src/app/layout.tsx`: `Cormorant_Garamond` (`--font-serif`, applied to logo, hero, and `h1`/`h2` headings with `tracking-tight`) and `Plus_Jakarta_Sans` (`--font-sans`, body default, tables, badges, inputs, and `tabular-nums` pricing).
  - Core palette: Gallery White (`#FFFFFF`), Soft Pearl (`#F7F6F3`), Deep Ink (`#18181B`), Muted Slate (`#52525B`), Rosewood (`#881337`), hairline borders (`#E4E4E7`).
- **Auth & Database**: `better-auth` + `@better-auth/mongo-adapter` + `mongodb` + `jwt()` plugin (`src/lib/auth.ts`, `src/lib/auth-client.ts`).
  - Connects via `process.env.DB_URI` to the `wedplan` database (Better Auth stores users in the `user` collection).
  - Email/password + **Google OAuth** (`socialProviders.google` via `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`) are enabled with additional user fields:
    - `role`: `"customer" | "vendor" | "admin"` (default `"customer"`, `input: true`; public signups are coerced to `"customer"` or `"vendor"` via `databaseHooks.user.create.before` so public admin signup is impossible).
    - `businessName`: optional string for vendors (`input: true`).
    - `vendorTier`: `"free" | "premium"` (default `"free"`, `input: false` — upgraded server-side via Stripe).
  - Blocked users (`isBlocked: true`) are prevented from creating sessions via `databaseHooks.session.create.before`.
  - Safe `callbackUrl` redirect helpers live in `src/lib/auth-redirect.ts` (`getSafeCallbackUrl`, `buildSignInUrl`, `buildSignUpUrl`, `getDefaultDashboardPath`) so unauthenticated users return to their original page after sign-in or sign-up.
- **Payments & Vendor Tiers**:
  - Free vendors can publish up to **3 active services** (enforced both in `AddServiceForm` / `vendor/add-service` and in `wedplan_server` `POST /api/service`).
  - Upgrading to **Premium** is a **one-time Stripe Checkout payment** (`$49.00 USD`, `mode: "payment"`) unlocking unlimited service listings.
  - `/payment-success` and `/payment-cancel` require an authenticated `vendor` session (`/payment-success` also requires `session_id` and verifies via `GET /api/payments/verify-session`, alongside Stripe webhook `POST /api/payments/webhook`).
- **Brand Assets**: Logo at `public/logo.png` (rendered by `src/components/shared/Logo.tsx`) and App Router favicon at `src/app/icon.png`.
- **Images**: `next.config.ts` allows remote images (ImgBB `i.ibb.co` uploads + Unsplash `images.unsplash.com`).

## Repository Layout (`src/`)
- `src/app/(public)/` — Routes sharing the public `Navbar`/`Footer` shell: landing page, `/services`, `/services/[id]` (auth-gated with dedicated `not-found.tsx`), `/sign-in`, `/sign-up`, `/payment-success`, `/payment-cancel` (vendor-gated).
- `src/app/dashboard/` — Role-based dashboards:
  - `customer/` — overview, `bookings/`, `profile/`.
  - `vendor/` — overview (with live slot usage), `services/`, `add-service/`, `bookings/`, `subscription/`, `profile/`.
  - `admin/` — overview (with live transactions & revenue), `services/`, `users/`, `transactions/`, `profile/`.
- `src/app/api/auth/` — Better Auth route handler.
- `src/components/` — Organized by domain:
  - `ui/` — Reusable primitives (`button`, `dialog` with `max-w-[95vw] max-h-[90vh] overflow-y-auto`, `input`, `select`, `sheet`, `table` with `overflow-x-auto`, `sonner`, etc.).
  - `shared/` — Cross-app components (`ServiceCard`, `ServiceCardSkeleton`, `StatCard`, `StatusBadge`, `SectionHeader`, `MotionSection`, `EmptyState`, `Logo`).
  - `layout/` — `Navbar`, `MobileNav` (with `min-h-[44px]` tap targets), `Footer`, `DashboardShell`, `DashboardSidebar`, `ProfileDropdown`.
  - `home/`, `services/`, `auth/`, `dashboard/` — Feature-specific components (`AuthShell`, `SubscriptionPlans`, `AdminTransactionsTable`, `AddServiceForm`, `ProfileSettingsForm`, etc.).
- `src/lib/apis/` — API fetch helpers (`public-api.ts` for public endpoints, `client-api.ts` `authApiFetch` for client auth requests, `server-api.ts` `serverAuthFetch` for Server Components).
- `src/types/wedding.ts` — Core domain types & constants (`SERVICE_CATEGORIES`, `UserRole`, `VendorTier`, `IWeddingService`, `BookingRequest`, `SubscriptionTransaction`, `IUser`, `UserProfile`, `ApiResponse`).
- `src/lib/` — `auth.ts` (server), `auth-client.ts` (client), `auth-redirect.ts` (safe callbackUrl helpers), `utils.ts`.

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
