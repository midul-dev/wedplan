# WedPlan — Wedding Planning & Vendor Marketplace

WedPlan is a full-stack wedding planning and vendor marketplace platform where couples discover vetted wedding professionals (venues, photographers, florists, caterers, stylists, and fashion ateliers), manage booking inquiries, and collaborate with vendors, while vendors manage their portfolios and upgrade for unlimited listings via Stripe.

---

## Important Features

- **Role-Based Authentication & Dashboards**
  - Powered by **Better Auth** (MongoDB adapter + JWT plugin) with three roles: **Customer**, **Vendor** (with `businessName` & `vendorTier`), and **Admin**.
  - Blocked accounts are prevented from creating new sessions.
- **Public Wedding Service Directory**
  - Server-side search, category filtering (6 wedding categories), location filtering, and sorting on `/services`.
  - Detailed service pages (`/services/[id]`) with transparent pricing, vendor details, and direct booking requests.
- **Booking Request & Status Management**
  - Couples can request bookings for specific event dates with duplicate active-booking prevention (same service, customer, and event date).
  - Vendors and Admins can update booking statuses (`pending`, `accepted`, `rejected`, `completed`, `cancelled`).
- **Vendor Tiers & One-Time Stripe Upgrade**
  - **Free Plan**: Vendors can publish up to **3 services** (enforced in both UI and backend API).
  - **Premium Plan**: One-time **\$49.00 USD** Stripe Checkout upgrade (`mode: "payment"`) unlocking **unlimited service listings**, live slot tracking, and Premium status.
  - Automatic session verification on `/payment-success` plus Stripe webhook support (`/api/payments/webhook`).
- **Admin Moderation & Financial Ledger**
  - Approve or reject vendor service listings, block/unblock users, and inspect real-time platform metrics and the read-only Stripe transactions ledger.
- **Profile Settings & Media Uploads**
  - Dedicated profile settings across Customer, Vendor, and Admin dashboards, with ImgBB image upload support and Sonner toast notifications.

---

## Technology Stack

### Client (`wedplan`)
- **Framework**: Next.js `16.4.6` (App Router, Turbopack, React Compiler)
- **Language**: TypeScript (`strict: true`) & React `19.3.0`
- **Styling & UI**: Tailwind CSS v4, `shadcn` (`base-nova`), `@base-ui/react`, `lucide-react`, `framer-motion`, `sonner`
- **Authentication**: `better-auth`, `@better-auth/mongo-adapter`, `mongodb`

### Server (`wedplan_server`)
- **Runtime & Framework**: Node.js, Express 5
- **Database**: MongoDB
- **Payments**: Stripe (`stripe`)
- **Auth Verification**: Better Auth JWT / JWKS verification middleware

---

## Installation Instructions

### 1. Clone Both Repositories

```bash
git clone https://github.com/midul-dev/wedplan.git
git clone https://github.com/midul-dev/wedplan_server.git
```

### 2. Install Dependencies

```bash
# Install client dependencies
cd wedplan
npm install

# Install server dependencies
cd ../wedplan_server
npm install
```

### 3. Configure Environment Variables

Create `.env` in **`wedplan/`**:

```env
DB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Create `.env` in **`wedplan_server/`**:

```env
PORT=5000
DB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:3000
BETTER_AUTH_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

---

## How to Run the Project Locally

1. **Start the Backend Server (`wedplan_server`)**:

   ```bash
   cd wedplan_server
   npm run dev
   ```

   The Express API will run at `http://localhost:5000`.

2. **Start the Frontend Client (`wedplan`)**:

   ```bash
   cd wedplan
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. *(Optional)* **Forward Stripe Webhooks Locally**:

   ```bash
   stripe listen --forward-to localhost:5000/api/payments/webhook
   ```

---

## Live Website Link

- **Live App**: [https://wedplan-app.vercel.app](https://wedplan-app.vercel.app) *(replace with your deployed production URL if different)*

---

## Client and Server Repository Links

- **Client Repository (`wedplan`)**: [https://github.com/midul-dev/wedplan](https://github.com/midul-dev/wedplan)
- **Server Repository (`wedplan_server`)**: [https://github.com/midul-dev/wedplan_server](https://github.com/midul-dev/wedplan_server)
