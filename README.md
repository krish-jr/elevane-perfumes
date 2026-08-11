# ÉLÉVANE — Haute Parfumerie & Luxury 3D Perfume E-Commerce

ÉLÉVANE is a full-stack production-ready luxury perfume e-commerce web application featuring cinematic French editorial aesthetics, interactive Three.js 3D bottle rendering, GSAP ScrollTrigger animations, multi-step scent finder quiz, shopping cart, multi-step checkout, JWT authentication, user account dashboard, and a complete admin management portal.

---

## 1. Features

- **Cinematic 3D Perfume Rendering**: Procedural Three.js & React Three Fiber flacon model with physical glass refraction, gold cap, liquid core, and floating gold dust particles.
- **GSAP 3D Scroll Experience**: 5-Scene synchronized scroll sequence controlling bottle camera trajectory, rotation, scale, top/heart/base note reveals, and purchase CTA.
- **Interactive Fragrance Finder**: 3-question scent concierge quiz matching user mood and botanical affinity to recommended flacons.
- **Complete E-Commerce Flow**: Product catalog with side filters, quick view modal, size selection (50ml/100ml), persistent shopping cart drawer, and 5-step checkout with order receipt generation.
- **Secure Authentication**: Password hashing with `bcryptjs`, JWT session cookies via `jose`, and role-based route protection (`CUSTOMER` vs `ADMIN`).
- **User Dashboard**: Order history tracker, wishlist manager, profile editor, and saved address book.
- **Admin Control Portal**: KPI statistics, product CRUD with fragrance notes, order status progression (`Pending` → `Delivered`), review moderation, and newsletter subscriber export.

---

## 2. Tech Stack

- **Frontend**: Next.js 14+ (App Router), React 19/18, TypeScript, Tailwind CSS
- **3D & Animations**: Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP with ScrollTrigger, Framer Motion, Lucide Icons
- **Backend & Security**: Next.js Route Handlers, Zod validation, `bcryptjs`, `jose` JWT
- **Database & ORM**: Prisma ORM with SQLite (`dev.db`) — zero external database setup required, PostgreSQL compatible

---

## 3. Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation
```bash
# 1. Install dependencies
npm install

# 2. Sync database schema & seed sample data
npm run db:push
npm run db:seed

# 3. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 4. Default Admin & Customer Accounts

### Admin Portal (`/admin`)
- **Email**: `admin@elevane.com`
- **Password**: `AdminPass123!`

### Customer Account (`/account`)
- **Email**: `client@elevane.com`
- **Password**: `CustomerPass123!`

---

## 5. Scripts

- `npm run dev`: Launch dev server at port 3000
- `npm run build`: Production build and TypeScript compilation check
- `npm run start`: Launch production build server
- `npm run lint`: Run ESLint checks
- `npm run db:push`: Sync Prisma schema with database
- `npm run db:seed`: Seed database with 6 luxury perfumes and default accounts

---

## 6. Environment Variables (`.env`)

```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="elevane-super-secret-jwt-key-2026-luxury-perfume-house"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

---

## 7. License

Distributed under the MIT License. Crafted for ÉLÉVANE Haute Parfumerie.
