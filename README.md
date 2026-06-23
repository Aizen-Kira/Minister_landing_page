# Minister Appointment Management System

A premium, responsive, bilingual (English & Tamil) public portal and administration dashboard built with Next.js, React, Tailwind CSS, Prisma, Neon PostgreSQL, and NextAuth.js.

The site is themed around the TVK party brand, featuring a premium dark interface for admin workflows and a balanced, accessible visual identity for the public booking portal.

---

## 🚀 Key Features

### Public Portal
* **Bilingual Experience**: Smooth localizations for English (`/en`) and Tamil (`/ta`).
* **Constituency Information**: Highlights minister achievements, biographies, and key government welfare schemes.
* **Appointment Requests**: Simple step-by-step booking form with dynamic time slot selection, input validation, and automatic visitor counting.
* **Appointment Tracking**: Citizens can track status updates in real time using their generated unique tracking ID.
* **PDF Pass Generator**: Automatically compiles a downloadable PDF pass for confirmed visitors containing QR coordinates.

### Admin Portal (`/admin/*`)
* **TVK Theme Alignment**: Premium dark interface (`bg-neutral-950`) with custom styling, clean gold border highlights (`border-accent`), and responsive text fields.
* **Responsive Dashboard**: Displays key metrics with color-coded status badges:
  * Pending → Gold/Amber (`text-accent`)
  * Confirmed → Green (`text-success`)
  * Not Confirmed → Red (`text-danger`)
* **Advanced Tables & Filters**: Fast text search matching citizen details and dynamic status categorization dropdowns.
* **Security & Traceability**:
  * Password toggle safety elements on credentials form.
  * Custom logout confirmation dialog protecting administrative sessions.
  * Audit logs listing actor timelines and status transitions.
* **Responsive Verification**: Optimized layouts for Mobile, Tablet, and Desktop viewports.

---

## 🛠️ Architecture Stack

* **Core**: Next.js 15+ (App Router, Turbopack, Server Actions) & TypeScript.
* **Database**: Neon Serverless PostgreSQL with Prisma ORM.
* **Authentication**: Credentials provider integration via Auth.js.
* **Notifications**: Transactional emails dispatched via Resend.
* **Styling**: Vanilla CSS variable maps integrated with Tailwind.
* **PDFs**: PDF pass rendering via custom React PDF layout engines.

---

## 📂 Project Structure

### New & Refactored Admin Files
* `src/app/admin/layout.tsx` — Root layout for the admin subtree providing custom fonts and wrapper tags.
* `src/app/admin/login/page.tsx` — Centered login interface with branding elements.
* `src/app/admin/login/LoginForm.tsx` — Credential submission form with password toggles.
* `src/app/admin/dashboard/page.tsx` — Metrics and analytics dashboard.
* `src/app/admin/dashboard/DashboardTable.tsx` — Interactive search, filter, and pagination logs table.
* `src/app/admin/appointments/[id]/page.tsx` — Review page containing the Appointment Summary Card and full citizen metadata.
* `src/app/admin/appointments/[id]/ApprovalForm.tsx` — Form for setting approved date/time and special instructions.
* `src/app/admin/audit-logs/page.tsx` — Trace table capturing actions, actors, and events.
* `src/components/layout/AdminHeader.tsx` — sticky global header with responsive drawer navigation and logout confirmations.

---

## ⚙️ Environment Variables

Copy the configuration values to a `.env` file in the project root:

```env
# Neon PostgreSQL Database Connection Strings
DATABASE_URL="postgresql://user:password@host/db?sslmode=require"
DIRECT_URL="postgresql://user:password@host/db?sslmode=require"

# Admin Access Credentials
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="ChangeMe123!"

# Auth.js / NextAuth Configuration
AUTH_SECRET="your-generated-random-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Resend Mail Integration
RESEND_API_KEY="re_..."
EMAIL_FROM="Minister Office <onboarding@resend.dev>"

# Public Rate Limits
RATE_LIMIT_WINDOW=60
RATE_LIMIT_MAX=5
```

---

## 🛠️ Database Setup

Run these commands locally to migrate your schema and seed the initial administrator:

```powershell
# Generate Prisma Client classes
npx prisma generate

# Create tables in Neon and apply migrations
npx prisma migrate dev --name init

# Seed admin user and mock records
npx prisma db seed
```

---

## 💻 Local Development

Run the development environment locally:

```powershell
# Install node packages
npm install

# Start the Next.js development server
npm run dev
```

Visit the routes below:
* Public Site: `http://localhost:3000/en`
* Admin Login: `http://localhost:3000/admin/login`

---

## ☁️ Vercel Deployment Guide

To deploy this project to Vercel:

### 1. Database Preparation
* Ensure your Neon PostgreSQL database instance is active.
* Note down your pooled `DATABASE_URL` (usually port `5432` or transaction pooler) and non-pooled `DIRECT_URL` (usually port `5432` or session connection).

### 2. Configure Environment Variables in Vercel
In the Vercel Dashboard, navigate to **Project Settings → Environment Variables** and add the following keys:
1. `DATABASE_URL` — Your database pooled connection string.
2. `DIRECT_URL` — Your database direct connection string (required for migrations).
3. `ADMIN_EMAIL` — Email for the admin user.
4. `ADMIN_PASSWORD` — Secure password for the admin user.
5. `AUTH_SECRET` — Generate a secure 32-character string (`openssl rand -base64 32`).
6. `NEXTAUTH_URL` — Set to your production deployment URL (e.g. `https://your-app.vercel.app`).
7. `RESEND_API_KEY` — Your production Resend API token.
8. `EMAIL_FROM` — Verified email address in Resend (e.g., `Office <noreply@yourdomain.com>`).

### 3. Build Configuration
* Vercel will automatically detect the Next.js application.
* **Build Command**: Set to `prisma generate && next build` (or verify that `prisma generate` is called inside your custom build script).
* **Install Command**: Set to `npm install`.

### 4. Deploying & Migrating Database
* Push your code to your linked GitHub repository.
* Vercel will automatically trigger a build.
* Once the deployment is live, run the migrations and seeds against your production database using:
  ```powershell
  npx prisma migrate deploy
  npx prisma db seed
  ```
