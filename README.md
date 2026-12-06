# CivicMind (Early-Phase Walkthrough Prototype)

> **AI-powered civic issue reporting and municipal management platform — current walkthrough build with Citizen Issue Reporting and Officer/Admin preview dashboards.**

---

## Current Scope

- **Citizen Portal (`/dashboard`, `/reports/new`, `/reports/[reportId]`, `/profile`, `/notifications`)**:
  - Firebase Authentication & profile onboarding (`/login`, `/register`, `/complete-profile`)
  - Manual civic issue submission with Cloudinary media uploads (`MediaService`), GPS auto-detection / reverse geocoding (`LocationService`), title, description, category, and severity
  - Real-time citizen dashboard & report detail tracking (no AI processing or officer allotment yet)
- **Officer Portal (`/officer`)**:
  - Role-protected Officer workspace displaying sample preview KPIs and dummy queue items (*live allotment, investigation, and resolution workflows are scheduled for upcoming phases*)
- **Admin Portal (`/admin`)**:
  - Role-protected Admin command center displaying sample executive KPIs, department breakdown, and dummy reports (*live AI analytics, routing overrides, and officer management are scheduled for upcoming phases*)

---

## Getting Started

1. Ensure `.env.local` is configured (see `env-example`).
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open **http://localhost:3000**.
