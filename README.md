# HIDDEN KUMAON — Regional Himalayan Tourism Platform (MVP)

> **Beyond the Famous. Into the Real Kumaon.**

A full-stack regional tourism website centred on the **Salt–Deghat–Bhikyasain belt** of western Almora, Uttarakhand — with transparently separated extended circuits into the **Ramganga/Marchula corridor**, **Gairsain & Adi Badri (Chamoli)**, **Doodhatoli, Pilsain & Binsar Mahadev (Pauri Garhwal)**, and **Budh Kedar (Tehri Garhwal)**.

---

## Architecture & Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 18, Vite 6, JavaScript, React Router v7, Tailwind CSS |
| **Animation** | **Motion** (`motion/react`) for UI entrances, transitions, drawers & cards · **GSAP + ScrollTrigger + `@gsap/react`** for scroll parallax & animated route timelines · **Lenis** smooth scroll (desktop only, reduced-motion safe) |
| **Interactive Map** | **Leaflet** (Carto Positron light basemap, accurate verified pins only, zero fake road lines) |
| **Backend** | Node.js, Express 4, Helmet, CORS, Rate Limiting, Zod validation, JWT + bcryptjs auth |
| **Database** | MongoDB Atlas via Mongoose 8 |
| **Media** | Optimised WebP assets stored in `client/public/images/...` + honest `asset-manifest.json` |

---

## Local Setup

### 1. Prerequisites
- Node.js 20+ (tested on Node v24.14.1)
- MongoDB Atlas free-tier cluster (or local MongoDB instance)

### 2. Environment Files
Copy both example files and fill in your credentials (never commit `.env` files):

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

- `server/.env`: set `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGINS`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and optional `WHATSAPP_NUMBER` / SMTP settings.
- `client/.env`: set `VITE_API_BASE_URL` (e.g. `http://localhost:5000`), optional `VITE_WHATSAPP_NUMBER` (digits only with country code), and `VITE_SITE_URL`.

### 3. Install Dependencies
```bash
npm run install:all
```

### 4. Seed Demo Data (Clearly Marked Unverified / Proposed)
```bash
npm run seed
```
This upserts:
- 16 published destination guides (including Sarainkhet)
- 7 proposed tour circuits (`Circuit A` through `Circuit G`)
- 1 flagship family stay (`Kotesarai / Kotsari Himalayan Home`) + 1 unpublished placeholder (`Second Owner Home near Vinod`)
- 6 original SEO travel guide articles
- **Zero fake reviews** (reviews only appear after genuine submission and admin approval)

### 5. Run Locally
In two terminals:
```bash
npm run dev:server   # API at http://localhost:5000
npm run dev:client   # App at http://localhost:5173
```

---

## REST API Reference

### Public Endpoints
- `GET /api/health` — service + MongoDB connection status
- `GET /api/destinations` — optional `?cluster=...&featured=true&core=true`
- `GET /api/destinations/:slug` — single published destination guide
- `GET /api/tours` — optional `?featured=true&category=...`
- `GET /api/tours/:slug` — single proposed tour circuit
- `GET /api/stays` — optional `?featured=true&workation=true` (excludes `internalNotes`)
- `GET /api/stays/:slug` — single published stay listing
- `GET /api/articles` / `GET /api/articles/:slug` — travel guide articles
- `GET /api/reviews` — **approved genuine reviews only**
- `POST /api/enquiries` — validated, sanitised, rate-limited trip enquiry (returns `referenceId` + WhatsApp link; `bookingConfirmed: false`)
- `POST /api/contact` — contact message submission
- `POST /api/reviews` — submits a review into the `pending` moderation queue

### Auth & Admin Endpoints (JWT Protected)
- `POST /api/auth/login` — returns signed JWT
- `GET /api/auth/me` — returns authenticated admin/editor profile
- `GET /api/admin/overview`
- `GET /api/admin/enquiries` · `PATCH /api/admin/enquiries/:id`
- `GET /api/admin/reviews` · `PATCH /api/admin/reviews/:id` (`admin` role)
- `GET/POST/PUT/DELETE /api/admin/destinations` (`POST/PUT/DELETE` require `admin`)
- `GET/POST/PUT/DELETE /api/admin/tours` (`POST/PUT/DELETE` require `admin`)
- `GET/POST/PUT/DELETE /api/admin/stays` (`POST/PUT/DELETE` require `admin`)

> Frontend `/admin` gives the owner a login-protected console to manage enquiries, approve genuine reviews, and update verification status on destinations.

---

## Deployment Guide & Free-Tier Caveats

### Frontend (Vercel / Netlify)
1. Import repository, set **Root Directory** to `client`.
2. Build command: `npm run build`, Output directory: `dist`.
3. Add SPA rewrite rule (e.g. `/* -> /index.html` with 200 status).
4. Set environment variables: `VITE_API_BASE_URL` (your Render URL), `VITE_SITE_URL`, optional `VITE_WHATSAPP_NUMBER`.

### Backend (Render Free Tier)
1. Create a new Web Service with **Root Directory** set to `server`.
2. Build command: `npm install`, Start command: `npm start`.
3. Add all variables from `server/.env.example`. Set `NODE_ENV=production` and include your deployed frontend origin in `CORS_ORIGINS`.

> **Important Free-Tier Limitations:** Free-tier Render services sleep after periods of inactivity and experience cold-start delays (often 30–60+ seconds on the first request). MongoDB Atlas free tiers also enforce storage/connection limits and may change terms over time. **Treat this initial setup as an MVP — never promise uninterrupted 24/7 uptime to paying guests on free tiers.**

### Google Search Console & GA4
1. Verify domain ownership inside Google Search Console and submit `https://hiddenkumaon.in/sitemap.xml`.
2. Add your GA4 measurement tag only after updating the Privacy Policy & cookie notice if required.
3. Replace placeholder canonical domain `https://hiddenkumaon.in` in `client/public/robots.txt`, `client/public/sitemap.xml`, and `VITE_SITE_URL`.

---

## Image Asset Manifest & Replacing Preview Visuals

All preview visuals currently live locally in `client/public/images/...` (optimised `.webp` + hero `.jpg` poster fallback) and are catalogued in `client/public/asset-manifest.json` and visibly at `/gallery`.

- **Owner-supplied videos & photos are now live & optimised**: 7 real photographs converted to lightweight WebP under `client/public/images/owner/` (and rotated upright where needed), plus 6 real Uttarakhand videos compressed to silent streaming H.264 MP4 under `client/public/videos/` (`kumaon-mist-hero.mp4`: 8.31 MB → 0.38 MB!).
- Below-the-fold videos use `<AmbientVideo />` with `IntersectionObserver` lazy loading, auto-pause offscreen, WebP posters, and `prefers-reduced-motion` / Save-Data protection.
- Remaining preview concept visuals (e.g., Pahadi thali, Adi Badri carved stone complex, workation desk) stay clearly labelled in [asset-manifest.json](client/public/asset-manifest.json) until owner shoots replace them.

---

## Still Requires Owner-Provided Verification Before Paid Launch

- [ ] Official revenue spelling & exact house GPS pin for **Kotesarai / Kotsari**
- [ ] Exact village GPS pin & road details for **Dotiyal (Deghat–Nail road)**
- [ ] Confirm exact village pin & road details for **Sarainkhet**
- [ ] Exact location, condition & amenities of the **second home near “Vinod”** (currently unpublished)
- [ ] Kotesarai renovation completion, bathroom/hot-water/heating/water-backup confirmation
- [ ] Live on-site **Wi-Fi speed tests** & Jio/Airtel signal report (before advertising workations)
- [ ] Actual road driving times, seasonal closures, guide partners & transport rates for Circuits A–G
- [ ] Authentic owner photographs/videos for every village, temple, room & Pahadi dish
- [ ] Applicable Uttarakhand homestay/tourism registration, insurance & tax compliance
- [ ] Real WhatsApp number & email notification provider (e.g. Resend/SMTP) in `server/.env`
- [ ] Genuine reviews from the first ten paying guests
