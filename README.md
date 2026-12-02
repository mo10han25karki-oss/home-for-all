# House For All

A real estate listing platform for Thailand: browse, search and save houses, apartments, condos, land and commercial spaces for sale or rent, contact agents, and manage listings from an agent dashboard and an admin panel.

> **Demo app:** there is no backend. All data (listings, users, inquiries, favorites, uploaded photos) is fake demo data stored in your browser's `localStorage`, so changes survive page reloads but stay on your device.

## Features

**Visitors**
- Homepage with hero search (city/district/address, buy or rent, property type), featured listings, categories, latest listings
- `/properties` search page: keyword, type, sale/rent, city, price, bedrooms, bathrooms and area filters; sorting; pagination. Every filter lives in the URL, so result pages can be shared
- Property detail page: photo gallery (arrow keys, thumbnails, full-screen lightbox), specs, amenities, agent card, contact form, similar properties
- Register / log in (mock auth)

**Logged-in users**
- Save favorites with the heart button (`/favorites`)
- Edit own profile (`/profile`)
- Contact forms are prefilled from the profile

**Agents** (`/dashboard`)
- Overview with listing and inquiry statistics
- My listings table with status tabs
- Create / edit listings with validation, amenity checkboxes and photo upload (data URLs, max 10 photos, 1.5 MB each, automatically resized)
- Status actions: unpublish to draft, republish, mark sold/rented, resubmit rejected listings
- Inquiries inbox: read messages, reply via email/phone links, mark contacted/closed
- Agent profile (agency name, bio, phone, avatar)

**Admins** (`/admin`)
- Platform statistics with simple bar charts
- Approve / reject pending listings, feature listings on the homepage, delete any listing
- Manage users: change roles, delete users (not yourself)
- Manage categories: rename, edit description, hide/show (hidden categories disappear from the homepage and filters)
- See all inquiries

**Rules enforced in the service layer** (not just hidden in the UI)
- The acting user's role is always read from the stored profile, never sent from the UI
- Agents can only change their own listings; admins can change any
- New agent listings start as **pending** and only an admin can approve or reject them
- Registration always creates a regular `user`. Only admins can promote someone to agent

## Tech stack

| Area | Library |
| --- | --- |
| Build | Vite 8, TypeScript 7 (strict) |
| UI | React 19, Tailwind CSS v4, shadcn/ui on **Base UI** (`@base-ui/react`), Lucide icons, sonner toasts |
| Routing | React Router 8 (lazy-loaded pages) |
| Data | TanStack Query 5, Zustand (session), mock services over `localStorage` |
| Forms | React Hook Form + Zod 4 |
| Quality | oxlint, Vitest + Testing Library + jsdom |

## Demo accounts

All demo accounts use the password **`password123`**. The login page has one-click "Use" buttons.

| Role | Email |
| --- | --- |
| Admin | admin@demo.com |
| Agent | agent1@demo.com, agent2@demo.com, agent3@demo.com |
| User | user1@demo.com, user2@demo.com |

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # start the dev server (http://localhost:5173)
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
npm run lint       # oxlint
npm test           # run the test suite once
npm run test:watch # run tests in watch mode
```

## Resetting the demo data

- Click **Reset demo data** in the site footer, or
- In the browser dev tools, delete the `localStorage` keys `hfa-db-v1` (database) and `hfa-session` (login) and reload.

The data is created from the seed files in `src/data` on first load. Browser storage is limited (about 5 MB), so very many uploaded photos can fill it up; the app then shows a "storage is full" message and nothing is half-saved.

## Folder structure

```
src/
├─ components/
│  ├─ ui/          shadcn/ui components (Base UI)
│  ├─ common/      EmptyState, ErrorState, PageHeader, ConfirmDialog, skeletons, form fields, …
│  ├─ layout/      site header and footer
│  └─ property/    PropertyCard, PropertyForm, ImageGallery, filters, tables, …
├─ data/           seed data, one file per table
├─ hooks/          TanStack Query hooks (use-properties, use-auth, use-favorites, …)
├─ layouts/        PublicLayout, DashboardLayout (sidebar)
├─ lib/            mock-db, permissions, errors, query keys, formatting, helpers
├─ pages/          route pages (dashboard/ and admin/ sub-folders)
├─ routes/         router, ProtectedRoute, RoleRoute
├─ schemas/        Zod schemas (property, inquiry, auth, profile)
├─ services/       async data services (the only code that touches the mock DB)
├─ store/          Zustand auth store
├─ test/           test setup and helpers
└─ types/          shared TypeScript types
```

## Swapping in a real backend later

The UI never touches `localStorage` directly. The layers are:

```
pages / components  →  hooks (TanStack Query)  →  services  →  lib/mock-db (localStorage)
```

To use a real API (for example Supabase or your own REST API):

1. Re-implement the functions in `src/services/*.service.ts` with the same names and return types, calling your API instead of `readDb()` / `writeDb()`.
2. Move the permission checks to the server (database row-level security or API middleware). `src/lib/permissions.ts` documents the rules to copy.
3. Replace `auth.service.ts` with real authentication (never store plain-text passwords; the demo does this only because it is fake local data).
4. Delete `src/lib/mock-db.ts` and `src/data` when nothing imports them anymore.

Hooks, pages and components can stay unchanged as long as the service signatures stay the same.

## Deployment

The app is a static single-page app: `npm run build` produces `dist/`.

- **Vercel:** import the repository, framework preset "Vite", build command `npm run build`, output directory `dist`. `vercel.json` rewrites all paths to `index.html` so deep links work.
- **Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` (copied into `dist/`) does the same SPA rewrite.
- Any other static host works if it serves `index.html` for unknown paths.

No environment variables are needed.
