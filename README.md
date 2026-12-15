<div align="center">

# 🦷 NepSmile

### AI-Powered Dental Care & Transparency Platform for Nepal

A full-stack web application built for the Nepali dental market — connecting patients, clinics, and referral partners with AI smile analysis powered by **Google Gemini**, transparent treatment journeys, and dental tourism cost comparisons in **NPR**.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

</div>

---

## 📖 Overview

**NepSmile** is a multi-role clinic platform built with React, TypeScript, Express, Prisma, and Google Gemini. It is localized for Nepal — prices are in **Nepalese Rupees (NPR)**, Kathmandu is the home clinic, and the tourism calculator compares Kathmandu care with major dental destinations like New Delhi, Bangkok, Singapore, London, Sydney, and New York.

The app has three main portals:

- **Patient portal** — 3D smile visualizer with Gemini AI analysis, Nepal dental tourism calculator, trust & transparency roadmap, appointments, documents, and messaging.
- **Admin dashboard** — lead management, patient records, referrals, trust/certification management, communication tools, and settings.
- **Referral portal** — dedicated dashboards for referring dentists and specialists.

---

## ✨ Features

- 🦷 **3D Smile Visualizer** — Interactive 3D dental model with upper/lower/full views built with `@react-three/fiber` and `three`.
- 🤖 **Google Gemini AI Analysis** — Image-based dental analysis powered directly by Google Gemini (`GEMINI_API_KEY`), with optional fallback providers and a built-in demo fallback.
- 🌍 **Nepal Dental Tourism Calculator** — Compare Kathmandu treatment costs (in NPR) with New Delhi, Bangkok, Singapore, London, Sydney, and New York — including flights and accommodation from your country.
- 🔐 **Trust Chain** — Transparent treatment milestones, Nepal Dental Council registration, certifications, and sterilization logs.
- 📲 **Follow-up Engine** — Medication schedules, automated follow-up rules, reminders, and notifications via Twilio SMS/WhatsApp.
- 📅 **Appointments & Messaging** — Appointment lifecycle management and secure in-app patient/clinic messaging.
- 🧑‍⚕️ **Referral Management** — Dentist and specialist referral flows with status tracking.
- 📱 **PWA Ready** — Installable progressive web app with offline-ready assets via `vite-plugin-pwa`.
- 🛡️ **Security** — JWT authentication with bcrypt hashing, Helmet headers, rate limiting, and CORS controls.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite, TypeScript, Tailwind CSS, Radix UI, Framer Motion, Recharts, Lucide |
| **3D Rendering** | `@react-three/fiber`, `@react-three/drei`, `three` |
| **Backend** | Node.js, Express 5, nodemon |
| **Database & ORM** | PostgreSQL (Render / Neon compatible), Prisma |
| **AI** | Google Gemini (`gemini-2.5-flash` default), optional OpenRouter / NVIDIA NIM / Hugging Face fallback |
| **Messaging** | Twilio SMS / WhatsApp |
| **Testing** | Jest, ts-jest, jest-environment-jsdom |
| **Tooling** | ESLint, TypeScript, PostCSS, Autoprefixer |

---

## 📁 Project Structure

```text
NepSmile/
├── api/
│   └── index.js                 # Vercel serverless API entry
├── docs/
│   └── TESTING.md               # Testing architecture and setup
├── prisma/
│   ├── schema.prisma            # PostgreSQL database schema (NPR defaults)
│   └── migrations/              # Prisma migrations
├── public/                      # Static assets, favicon, PWA icons
├── server/
│   ├── index.cjs                # Express app entry point
│   ├── lib/prisma.cjs           # Prisma client wrapper
│   ├── routes/                  # REST API route modules
│   ├── services/                # Gemini AI and notification services
│   └── seed_missing_data.cjs    # Demo data seeding script
├── src/
│   ├── components/              # Shared UI, layouts, 3D viewer
│   ├── context/                 # Auth and theme contexts
│   ├── lib/                     # Utility helpers
│   ├── pages/
│   │   ├── admin/               # Admin dashboard pages
│   │   ├── auth/                # Login and registration
│   │   ├── patient/             # Patient portal pages
│   │   ├── public/              # Landing page sections
│   │   └── referral/            # Dentist and specialist pages
│   ├── utils/                   # Validation helpers
│   ├── App.tsx                  # Route definitions
│   └── main.tsx                 # React entry point
├── .env.example                 # Environment variable template
├── jest.config.cjs
├── tailwind.config.js
├── vercel.json                  # Vercel routing / build config
├── render.yaml                  # Render blueprint (web + PostgreSQL)
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** 10+
- A **PostgreSQL** database (Render Postgres, Neon, or local)

### 1. Clone the repository

```bash
git clone https://github.com/sanshre-sandip/GDG-Kathmandu-2026-Buildathon.git
cd GDG-Kathmandu-2026-Buildathon
```

### 2. Install dependencies

```bash
npm install
npx prisma generate
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"

# Server
NODE_ENV=development
API_PORT=5001
PORT=5000
CORS_ORIGINS=http://localhost:5000

# Auth
JWT_SECRET=replace-with-a-long-random-string
JWT_EXPIRES_IN=7d

# AI — Google Gemini (primary)
AI_PROVIDER=gemini
AI_FALLBACK_PROVIDER=demo
GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash

# Optional fallback AI providers
OPENROUTER_API_KEY=
OPENROUTER_MODEL=google/gemini-2.0-flash-001
NVIDIA_API_KEY=
NVIDIA_MODEL=google/gemma-3n-e4b-it
HF_API_KEY=
HF_MODEL=Salesforce/blip2-opt-2.7b

# Twilio (optional — required for SMS/WhatsApp features)
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
TWILIO_WHATSAPP_NUMBER=
TWILIO_STATUS_CALLBACK_URL=
```

Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey). If `GEMINI_API_KEY` is omitted, the smile analysis falls back to demo mode automatically.

### 4. Set up the database

```bash
npx prisma db push
```

Optionally seed demo data:

```bash
node server/seed_missing_data.cjs
```

Demo accounts are also created automatically on first API use if the database has no users.

### 5. Run the app

```bash
npm run dev
```

This starts both servers concurrently:

- **Frontend (Vite):** http://localhost:5000
- **API (Express):** http://localhost:5001

Health check: `GET http://localhost:5001/api/health`

---

## 👥 Demo Accounts

All demo accounts use the password **`demo123`** and are stored in the database:

| Role | Email | Password | Dashboard |
|---|---|---|---|
| 🧑‍🦱 **Patient** | `patient@nepsmile.com` | `demo123` | `/patient` |
| 🛠️ **Admin** | `admin@nepsmile.com` | `demo123` | `/admin` |
| 🦷 **Dentist** | `dentist@nepsmile.com` | `demo123` | `/referral/dentist` |
| 🔬 **Specialist** | `specialist@nepsmile.com` | `demo123` | `/referral/specialist` |

The Login page includes one-click buttons for each demo role. You can also register a new patient account at `/register`.

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start client and server in development mode |
| `npm run dev:client` | Start Vite dev server only |
| `npm run dev:server` | Start Express server with nodemon |
| `npm run build` | Type-check and build the frontend for production |
| `npm start` | Run the production Express server (serves `dist/`) |
| `npm run preview` | Preview the production Vite build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Jest unit tests |
| `npm run test:coverage` | Run tests with coverage report |

---

## 🔌 API Overview

All API routes are prefixed with `/api`:

| Route | Purpose |
|---|---|
| `/api/auth` | Registration, login, profile |
| `/api/patients` | Patient records |
| `/api/admin` | Admin dashboard operations |
| `/api/ai` | Google Gemini smile analysis |
| `/api/referrals` | Dentist/specialist referrals |
| `/api/appointments` | Appointment scheduling and status |
| `/api/files` | File uploads and documents |
| `/api/tourism` | Nepal treatment and travel cost data (NPR) |
| `/api/notifications` | User notifications |
| `/api/medications` | Medication schedules |
| `/api/followups` | Automated follow-up rules and reminders |

---

## 🧪 Testing

NepSmile uses **Jest** with `ts-jest` and `jest-environment-jsdom`.

```bash
npm run test
npm run test:coverage
```

See [`docs/TESTING.md`](docs/TESTING.md) for the full testing setup.

---

## ☁️ Deployment (Vercel)

The project deploys to Vercel as a Vite frontend plus an Express serverless API function (`api/index.js`), with `vercel.json` handling build, routing, and SPA fallback.

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite** (config is also supplied by `vercel.json`).
3. Add environment variables:
   - `DATABASE_URL` — your PostgreSQL connection string (with `?sslmode=require`)
   - `JWT_SECRET` — a long random string
   - `JWT_EXPIRES_IN=7d`
   - `AI_PROVIDER=gemini`
   - `AI_FALLBACK_PROVIDER=demo`
   - `GEMINI_API_KEY` — your Google Gemini API key
   - `GEMINI_MODEL=gemini-2.5-flash`
   - Optional: Twilio keys
4. Deploy. Check `https://<your-project>.vercel.app/api/health`.

**Notes:**
- Reminder cron jobs don't run persistently in serverless mode; configure a Vercel Cron or external scheduler if needed.
- File uploads on Vercel are stored in `/tmp` and are not persistent across invocations.

---

## ☁️ Deployment (Render)

This repository includes a `render.yaml` blueprint that provisions both the **Render PostgreSQL database** and the **web service**.

1. Push the repository to GitHub.
2. In the Render dashboard, choose **New → Blueprint** and select this repository.
3. Render creates the Postgres database and web service automatically, wires `DATABASE_URL`, and generates `JWT_SECRET`.
4. Add `GEMINI_API_KEY` (and optional Twilio keys) in the service's **Environment** tab.
5. Once deployed, open the service URL — the Express server serves both the API and the built frontend.

If you prefer manual setup instead of the blueprint:

- **Database:** New → PostgreSQL → copy the **Internal Database URL**.
- **Web Service:** New → Web Service, root directory `.`,
  - Build command: `npm install && npx prisma generate && npm run build`
  - Start command: `npx prisma db push && node server/index.cjs`
  - Environment: `NODE_ENV=production`, `DATABASE_URL=<Internal Database URL>`, `JWT_SECRET=<random string>`, `GEMINI_API_KEY=<key>`

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Commit your changes: `git commit -m "feat: add my feature"`
3. Push the branch: `git push origin feature/my-feature`
4. Open a pull request

---

<div align="center">

**Built by [sanshre-sandip](https://github.com/sanshre-sandip)** · NepSmile · Kathmandu, Nepal 🇳🇵

</div>
