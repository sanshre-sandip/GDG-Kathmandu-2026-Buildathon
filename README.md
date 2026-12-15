<div align="center">

# 🦷 Global Smile

### Patient Acquisition & Transparency Platform for Prosthodontic Clinics

A full-stack web application that helps dental clinics manage patients, referrals, appointments, treatment transparency, and international dental tourism — with an AI-assisted smile analysis and follow-up engine.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

</div>

---

## 📖 Overview

**Global Smile** is a multi-role clinic platform built with React, TypeScript, Express, and Prisma. It brings the entire patient journey into one place: discovering treatments, understanding costs, sharing records, booking appointments, tracking referrals, and staying engaged after treatment.

The app has three main areas:

- **Patient portal** — 3D smile visualizer, treatment tourism calculator, trust & transparency roadmap, appointments, documents, and messaging.
- **Admin dashboard** — lead management, patient records, referrals, trust/certification management, communication tools, and settings.
- **Referral portal** — dedicated views for referring dentists and specialists.

---

## ✨ Features

- 🦷 **3D Smile Visualizer** — Interactive 3D dental model with upper/lower/full views built with `@react-three/fiber` and `three`.
- 🌍 **Dental Tourism Calculator** — Compare treatment costs across cities and estimate travel savings.
- 🔐 **Trust Chain** — Transparent treatment milestones, certifications, and sterilization logs.
- 🤖 **AI Smile Analysis** — Image-based dental analysis with a provider fallback chain (OpenRouter, NVIDIA NIM, Hugging Face, and a local demo fallback).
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
| **AI Providers** | OpenRouter, NVIDIA NIM, Hugging Face (with demo fallback) |
| **Messaging** | Twilio SMS / WhatsApp |
| **Testing** | Jest, ts-jest, jest-environment-jsdom |
| **Tooling** | ESLint, TypeScript, PostCSS, Autoprefixer |

---

## 📁 Project Structure

```text
Global-Smile/
├── docs/
│   └── TESTING.md               # Testing architecture and setup
├── prisma/
│   ├── schema.prisma            # PostgreSQL database schema
│   └── migrations/              # Prisma migrations
├── public/                      # Static assets, favicon, PWA icons
├── server/
│   ├── index.cjs                # Express app entry point
│   ├── lib/prisma.cjs           # Prisma client wrapper
│   ├── routes/                  # REST API route modules
│   ├── services/                # AI and notification services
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
├── .env.example                 # Environment variable template (see below)
├── jest.config.cjs
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** 10+
- A **PostgreSQL** database (local or [Neon](https://neon.tech/))

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Global-Smile
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/global_smile?sslmode=require"

# Server
NODE_ENV=development
API_PORT=5001
PORT=5000
CORS_ORIGINS=http://localhost:5000

# Auth
JWT_SECRET=replace-with-a-long-random-string
JWT_EXPIRES_IN=7d

# AI providers (optional — falls back to demo mode if unset)
AI_PROVIDER=openrouter
AI_FALLBACK_PROVIDER=demo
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

### 4. Set up the database

```bash
npx prisma generate
npx prisma db push
# or apply existing migrations:
# npx prisma migrate deploy
```

Optionally seed demo data:

```bash
node server/seed_missing_data.cjs
```

### 5. Run the app

```bash
npm run dev
```

This starts both servers concurrently:

- **Frontend (Vite):** http://localhost:5000
- **API (Express):** http://localhost:5001

Health check: `GET http://localhost:5001/api/health`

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
| `/api/ai` | AI smile analysis |
| `/api/referrals` | Dentist/specialist referrals |
| `/api/appointments` | Appointment scheduling and status |
| `/api/files` | File uploads and documents |
| `/api/tourism` | Treatment and travel cost data |
| `/api/notifications` | User notifications |
| `/api/medications` | Medication schedules |
| `/api/followups` | Automated follow-up rules and reminders |

---

## 🧪 Testing

Global Smile uses **Jest** with `ts-jest` and `jest-environment-jsdom`.

```bash
npm run test
npm run test:coverage
```

See [`docs/TESTING.md`](docs/TESTING.md) for the full testing setup.

---

## ☁️ Deployment (Vercel)

The project deploys to Vercel as a Vite frontend plus an Express serverless API function (`api/[...path].js`), with `vercel.json` handling build, routing, and SPA fallback.

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite** (config is also supplied by `vercel.json`).
3. Add environment variables:
   - `DATABASE_URL` — your Render PostgreSQL **External Database URL** (with `?sslmode=require`)
   - `JWT_SECRET` — a long random string
   - `JWT_EXPIRES_IN=7d`
   - Optional: AI and Twilio keys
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
4. Optionally add AI/Twilio keys in the service's **Environment** tab.
5. Once deployed, open the service URL — the Express server serves both the API and the built frontend.

If you prefer manual setup instead of the blueprint:

- **Database:** New → PostgreSQL → copy the **Internal Database URL**.
- **Web Service:** New → Web Service, root directory `.`,
  - Build command: `npm install && npx prisma generate && npm run build`
  - Start command: `npx prisma db push && node server/index.cjs`
  - Environment: `NODE_ENV=production`, `DATABASE_URL=<Internal Database URL>`, `JWT_SECRET=<random string>`

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Commit your changes: `git commit -m "feat: add my feature"`
3. Push the branch: `git push origin feature/my-feature`
4. Open a pull request

---

<div align="center">

**Built by [sanshre-sandip](https://github.com/sanshre-sandip)**

</div>
