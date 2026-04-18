# WiFi Tester

Local **download / upload throughput** tests against your own **NestJS** API — useful for Wi‑Fi and LAN checks, not a public ISP speedtest.

## Stack

| Part        | Tech                          |
|------------|--------------------------------|
| Backend    | NestJS (Express), TypeScript |
| Frontend   | React 19, Vite 6, TypeScript  |
| Routing    | React Router 7                 |
| Meta / SEO | react-helmet-async             |

## Prerequisites

- **Node.js** 18+ (20 LTS recommended)
- **npm**

## Install and run

Default ports: **frontend `3000`**, **API `4000`**. The Vite dev server proxies `/api` to `http://localhost:4000`.

### 1. Install dependencies

From the repository root, install packages for the backend and frontend (each folder has its own `package.json`):

```bash
cd backend
npm install
```

```bash
cd frontend
npm install
```

You can run these in one terminal after the other, or use two terminals when you start the servers below.

### 2. Run the API (development)

```bash
cd backend
npm run start:dev
```

The API listens at **`http://localhost:4000`**, with routes under **`/api`** (for example `http://localhost:4000/api/health`).

If port **4000** is already in use, set **`PORT`** before starting: on macOS/Linux `PORT=4001 npm run start:dev`, on Windows PowerShell `$env:PORT=4001; npm run start:dev`.

### 3. Run the web app (development)

In a **second** terminal:

```bash
cd frontend
npm run dev
```

Open **http://localhost:3000**. With `host: true` in Vite, you can also use your machine’s LAN IP from other devices on the same network.

### Production builds

Build and run the API:

```bash
cd backend
npm run build
npm run start:prod
```

Build the frontend and preview the static output locally:

```bash
cd frontend
npm run build
npm run preview
```

Serve the contents of **`frontend/dist`** with any static file host; use SPA fallback to **`index.html`** for client-side routes. If the API is on another origin than the site, set **`VITE_API_BASE`** to that API origin (see [Environment variables](#environment-variables)).

## Environment variables

### Backend

| Variable | Description |
|----------|-------------|
| `PORT`   | HTTP port (default **4000** from `APP_CONSTANTS`) |
| `HOST`   | Bind address (default **0.0.0.0**) |

### Frontend (`frontend/.env` / `.env.production`)

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE` | API origin when **not** using the Vite proxy (e.g. `https://api.example.com`). Empty in dev = same-origin + proxy. |
| `VITE_SITE_URL` | Public site URL (no trailing slash) for canonical URLs and Open Graph — e.g. `https://yourdomain.com` |

## API (summary)

All routes are under the **`/api`** prefix.

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/health` | Health check |
| GET | `/api/speed/download?mb=` | Stream test payload (download throughput) |
| POST | `/api/speed/upload` | Raw body upload (upload throughput) |

## Project layout

```
testSpeed/
├── backend/          # NestJS app (`src/main.ts`, `speed`, `health`, `config`)
├── frontend/         # Vite + React (`src/`, `public/`)
└── README.md
```

Branding and app name live in **`frontend/src/config/app.ts`** (`APP_NAME`, `APP_LOGO_URL`). Author and contact: **`frontend/src/config/signature.ts`**.

## License

Private project — all rights reserved unless you add a license file.

## Author

Bilal Zouine
