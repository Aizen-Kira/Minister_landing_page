# Production Architecture Upgrade

This document upgrades the current TVK-themed minister appointment system from a working file-backed implementation into a production deployment architecture. It intentionally preserves the current UI, routes, branding, workflows, localization, and business logic.

## 1. Architecture Review

### Current Architecture

Frontend:
- Next.js App Router with localized public routes at `/en` and `/ta`.
- Appointment request flow at `/[locale]/appointment`, success page, and tracking page.
- Admin UI at `/admin/login`, `/admin/dashboard`, `/admin/appointments/[id]`, and `/admin/audit-logs`.
- Styling uses Tailwind CSS v4 tokens in `src/app/globals.css`.

Backend:
- Next.js Route Handlers under `src/app/api/appointments`.
- Server Actions for admin login/logout.
- Validation is handled with Zod in `src/lib/validation.ts`.
- Rate limiting is currently in-memory in `src/lib/rate-limit.ts`.

Authentication:
- Custom signed HTTP-only cookie session in `src/lib/auth.ts`.
- Admin credentials are read from environment variables.
- Password hash support exists, but there is no users table or multi-staff management yet.

Database layer:
- `src/lib/db.ts` persists appointments and audit logs to `data/appointments.json`.
- This is suitable for local development and demos only.

Email layer:
- `src/lib/email.ts` contains acknowledgement, confirmation, and rejection templates.
- Resend is used when `RESEND_API_KEY` exists.
- Development fallback logs email events to the console.

Logging layer:
- `src/lib/logger.ts` emits structured JSON logs to stdout.
- `audit_logs` are persisted in the file-backed store.

Admin workflow:
- Admin logs in, views metrics and appointment table, opens a request, confirms or rejects it, and triggers the matching email template.

### Strengths

- Clear route structure and working public/admin workflows.
- Zod validation exists at API boundaries.
- Email templates are centralized.
- Audit log concept is already present.
- The UI is separated from the persistence layer, making database migration straightforward.

### Weaknesses

- File-backed JSON persistence is not safe for serverless or multi-user production.
- In-memory rate limiting does not work across multiple instances.
- Custom auth is too limited for multi-role staff operations.
- No durable notification tracking or retry queue.
- No production error monitoring.
- No database constraints, indexes, or transactional guarantees.

### Bottlenecks

- `data/appointments.json` becomes a single write hotspot.
- Appointment ID generation counts existing records, which can race under concurrent submissions.
- Listing all appointments in memory will slow down as records grow.
- Email sending happens inline during the request, so provider latency affects users.

### Production Risks

- Data loss on redeploy or ephemeral filesystem.
- Duplicate appointment IDs during concurrent submissions.
- No reliable backup or disaster recovery.
- Limited staff accountability without users/roles in a database.
- Failed emails are not retried or tracked durably.

## 2. Recommended Tech Stack

### Frontend

Recommended:
- Next.js App Router
- TypeScript strict mode
- Tailwind CSS v4
- ShadCN UI primitives where richer admin controls are needed

Why:
- Current project already uses this stack.
- App Router supports public pages, admin pages, route handlers, and server actions in one deployment.
- TypeScript and Tailwind keep the codebase predictable.

Tradeoffs:
- Next.js can blur frontend/backend boundaries if conventions are not enforced.
- Serverless execution requires external persistence for all state.

Alternatives:
- Remix: strong form model, but would require a rewrite.
- Laravel/Inertia: good admin workflows, but not aligned with current code.

### Backend

Recommended:
- Next.js Route Handlers for REST APIs.
- Server Actions only for UI-adjacent authenticated actions.
- Background jobs for email retries and future SMS/PDF generation.

Why:
- Keeps the current API shape.
- Route Handlers map cleanly to `/api/appointments`.
- Background jobs prevent slow providers from blocking user requests.

Tradeoffs:
- Vercel does not provide a native long-running queue worker.
- A separate queue provider is needed for robust async processing.

Alternatives:
- Express/NestJS service: more explicit backend boundary, but adds operational overhead.
- tRPC: type-safe, but less useful for public REST endpoints.

### Database

Evaluated:
- PostgreSQL
- MongoDB
- MySQL

Recommended: PostgreSQL.

Why:
- Appointment data is relational and benefits from transactions, constraints, indexes, and reporting queries.
- Users, appointments, audit logs, and notifications have clear relationships.
- PostgreSQL is mature and well-supported by Neon, Supabase, Railway, and AWS RDS.

Benefits:
- Strong consistency.
- Durable long-term retention.
- Good search and reporting options.
- Supports row-level security if Supabase is used later.

Tradeoffs:
- Requires schema migrations and connection management.
- Serverless deployments should use pooling or a serverless-friendly provider.

Alternatives:
- MongoDB: flexible, but weaker fit for relational admin reporting.
- MySQL: viable, but PostgreSQL has stronger JSON/indexing/extensions for future growth.

### ORM

Evaluated:
- Prisma
- Drizzle

Recommended: Prisma.

Why:
- Excellent developer experience for schema-driven applications.
- Easy migrations, generated client, and readable models.
- Good fit for an appointment platform with clear entities.

Benefits:
- Fast onboarding for future developers.
- Strong type generation.
- Migration tooling is mature.

Tradeoffs:
- Query performance tuning can be less direct than SQL-first ORMs.
- Serverless deployments need Prisma Accelerate, Neon pooling, or careful connection handling.

Alternative:
- Drizzle is lighter and SQL-adjacent, but Prisma is better for maintainability in this project.

### Authentication

Evaluated:
- Auth.js
- Clerk
- Custom Auth

Recommended: Auth.js with Prisma adapter.

Why:
- Supports database-backed sessions and credentials provider.
- Keeps control over staff accounts and roles.
- Avoids external identity vendor lock-in for a government-adjacent office workflow.

Benefits:
- Secure session handling.
- Role data can live in the database.
- Works with Next.js App Router.

Tradeoffs:
- More setup than Clerk.
- Credentials auth must be configured carefully.

Alternatives:
- Clerk is excellent for speed, but introduces third-party dependency and cost.
- Custom auth should be avoided beyond prototypes.

### Email

Evaluated:
- Resend
- AWS SES
- SendGrid

Recommended: Resend for initial production, AWS SES for high-volume mature deployments.

Why:
- Resend is simple, developer-friendly, and already matches the current implementation.
- SES is cost-effective at scale but more operationally involved.

Benefits:
- Resend has quick setup and clean API.
- Templates can remain code-owned.

Tradeoffs:
- Resend pricing and regional compliance must be reviewed for official use.
- SES requires domain verification and more configuration.

### File Storage

Evaluated:
- Cloudinary
- AWS S3
- UploadThing

Recommended: Cloudinary for public website media, S3 for official private documents if added later.

Why:
- Cloudinary handles image transformations, delivery, and optimization well.
- The current site is image-heavy and public-facing.

Tradeoffs:
- Cloudinary is media-specific.
- S3 is more general but requires CDN/image processing setup.

### Logging and Monitoring

Recommended:
- Sentry for application errors.
- Better Stack or Logtail for structured logs.
- Database audit logs for business events.

Why:
- Errors, infrastructure logs, and business audit history are different concerns.
- Keeping audit logs in the database makes admin actions reviewable even if external logs expire.

## 3. Production Database Design

### Tables

`appointments`

```text
id uuid primary key
appointment_id text unique not null
name text not null
mobile text not null
email text not null
requested_date date not null
preferred_time text not null
vehicle_number text
visitor_count integer not null
purpose text not null
organization text
status appointment_status not null default 'Pending'
approved_date date
approved_time text
approved_vehicle_number text
special_instructions text
created_at timestamptz not null default now()
updated_at timestamptz not null default now()
```

`users`

```text
id uuid primary key
email text unique not null
password_hash text not null
role user_role not null
created_at timestamptz not null default now()
updated_at timestamptz not null default now()
```

Roles:

```text
Admin
PA
Staff
```

`audit_logs`

```text
id uuid primary key
appointment_id uuid references appointments(id)
user_id uuid references users(id)
action text not null
metadata jsonb
created_at timestamptz not null default now()
```

`notifications`

```text
id uuid primary key
appointment_id uuid references appointments(id)
type text not null
recipient text not null
subject text not null
body text not null
status notification_status not null default 'Pending'
provider text
provider_message_id text
attempt_count integer not null default 0
last_error text
sent_at timestamptz
created_at timestamptz not null default now()
updated_at timestamptz not null default now()
```

### ER Diagram Description

- One `user` can create many `audit_logs`.
- One `appointment` can have many `audit_logs`.
- One `appointment` can have many `notifications`.
- `appointments.status` controls the citizen/admin workflow state.
- `notifications.status` tracks email delivery independently from appointment status.

### Indexing Strategy

- Unique index on `appointments.appointment_id`.
- Index on `appointments.status`.
- Index on `appointments.requested_date`.
- Composite index on `appointments.status, requested_date`.
- Index on `appointments.mobile`.
- Index on `appointments.email`.
- Index on `audit_logs.appointment_id`.
- Index on `audit_logs.user_id`.
- Index on `audit_logs.created_at`.
- Index on `notifications.appointment_id`.
- Index on `notifications.status`.

### Query Optimization Strategy

- Dashboard list should query only the current page with `take` and `skip`.
- Search should use indexed exact fields first: appointment ID, mobile, email.
- Use PostgreSQL full-text search later for purpose/organization.
- Dashboard metrics should be computed via grouped count queries, not client filtering.
- Audit logs should be paginated by `created_at`.

## 4. Security Architecture

### Authentication

- Use Auth.js credentials provider with Prisma adapter.
- Store `passwordHash` using Argon2id or bcrypt.
- Use database-backed sessions for revocation and auditing.
- Set cookies as `httpOnly`, `secure`, `sameSite=lax`.

### Authorization

Role-based access control:
- `Admin`: full access, user management, appointment actions, audit logs.
- `PA`: appointment review, approval/rejection, audit logs.
- `Staff`: read-only dashboard and appointment details.

Admin APIs must check both authentication and role permissions.

### Rate Limiting

Protect:
- Login attempts by IP and email.
- Public appointment submissions by IP, mobile, and email.
- Admin APIs by session/user ID.

Recommended provider:
- Upstash Redis or Vercel KV.

### CSRF Protection

- Auth.js handles CSRF for auth flows.
- Mutating server actions should use framework protections.
- REST mutations should require authenticated session and same-origin checks for admin routes.

### XSS Protection

- React escapes content by default.
- Sanitize user-controlled text before rendering in rich contexts.
- Keep `Content-Security-Policy` restrictive once all external domains are known.

### SQL Injection Prevention

- Use Prisma parameterized queries.
- Never concatenate user input into raw SQL.
- Validate all request bodies with Zod before persistence.

### Secrets Management

- No secrets in code or committed files.
- Store secrets in Vercel project environment variables.
- Rotate `AUTH_SECRET`, database credentials, and email keys on staff changes.

### Environment Separation

Development:
- Local database or Neon branch.
- Console email fallback allowed.

Staging:
- Separate database.
- Real email provider with test recipients or sandbox domain.

Production:
- Production database.
- Verified email domain.
- Monitoring enabled.
- Backups and alerts enabled.

## 5. Deployment Architecture

### Evaluated Options

Option A: Vercel + Neon PostgreSQL

Benefits:
- Best fit for current Next.js app.
- Serverless-friendly PostgreSQL.
- Low operational overhead.
- Good cost/scalability balance.

Tradeoffs:
- Background jobs need a separate service/provider.
- Connection pooling must be configured.

Option B: Railway

Benefits:
- Simple full-stack deployment.
- PostgreSQL and app in one platform.

Tradeoffs:
- Less optimized for Next.js edge/serverless patterns.
- Scaling and previews are less polished than Vercel.

Option C: AWS

Benefits:
- Maximum control and compliance options.
- SES/S3/RDS/CloudWatch are mature.

Tradeoffs:
- Higher operational complexity.
- More setup and maintenance.

### Recommendation

Choose Vercel + Neon PostgreSQL for the first production deployment.

Why:
- Best simplicity-to-reliability ratio.
- Strong Next.js deployment support.
- Neon provides serverless PostgreSQL with branching and pooling.
- Easy path to add Upstash Redis and Sentry.

### Architecture Diagram Description

```text
Citizen Browser
  -> Vercel Next.js App
  -> /api/appointments
  -> Zod validation
  -> Prisma
  -> Neon PostgreSQL
  -> Notification record
  -> Resend email

Admin Browser
  -> Vercel Next.js App
  -> Auth.js session
  -> Protected admin routes
  -> Prisma
  -> Neon PostgreSQL
  -> Audit logs
  -> Resend email

Monitoring
  -> Sentry for errors
  -> Better Stack/Logtail for logs
```

### Scaling Strategy

- Use Vercel serverless scaling for web/API routes.
- Use Neon pooled connection URL for Prisma.
- Move rate limits to Redis.
- Move email retries to a queue if volume grows.
- Add database indexes before data volume grows.

### Backup Strategy

- Enable Neon PITR or scheduled backups.
- Export daily logical backups for critical records.
- Store backup restore procedure in operations docs.

### Disaster Recovery Plan

- Keep infrastructure environment variables documented.
- Restore latest Neon backup to a new branch/database.
- Point `DATABASE_URL` to restored database.
- Redeploy Vercel.
- Verify login, appointment creation, and admin dashboard.

## 6. Environment Variables

```env
DATABASE_URL=
DIRECT_URL=
AUTH_SECRET=
ADMIN_EMAIL=
ADMIN_PASSWORD=
ADMIN_PASSWORD_HASH=
RESEND_API_KEY=
EMAIL_FROM=
APP_URL=
RATE_LIMIT_WINDOW=
RATE_LIMIT_MAX=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
SENTRY_DSN=
BETTER_STACK_SOURCE_TOKEN=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
NODE_ENV=
```

Variable explanations:
- `DATABASE_URL`: pooled PostgreSQL connection used by the app.
- `DIRECT_URL`: direct PostgreSQL URL used by migrations.
- `AUTH_SECRET`: secret used to sign/encrypt sessions.
- `ADMIN_EMAIL`: initial administrator email.
- `ADMIN_PASSWORD`: temporary seed password for local setup.
- `ADMIN_PASSWORD_HASH`: hashed admin password for production.
- `RESEND_API_KEY`: email provider API key.
- `EMAIL_FROM`: verified sender address.
- `APP_URL`: public application URL.
- `RATE_LIMIT_WINDOW`: rate limit window in seconds.
- `RATE_LIMIT_MAX`: max requests per window.
- `UPSTASH_REDIS_REST_URL`: Redis rate limiting URL.
- `UPSTASH_REDIS_REST_TOKEN`: Redis rate limiting token.
- `SENTRY_DSN`: application error monitoring DSN.
- `BETTER_STACK_SOURCE_TOKEN`: structured log shipping token.
- `CLOUDINARY_CLOUD_NAME`: public image/media cloud name.
- `CLOUDINARY_API_KEY`: media API key.
- `CLOUDINARY_API_SECRET`: media API secret.
- `NODE_ENV`: runtime environment.

## 7. Migration Plan

### Step 1: Database Setup

- Create Neon PostgreSQL project.
- Create development, staging, and production branches/databases.
- Add `DATABASE_URL` and `DIRECT_URL` to local `.env`.

### Step 2: ORM Setup

- Install Prisma and Prisma Client.
- Create `prisma/schema.prisma`.
- Define `Appointment`, `User`, `AuditLog`, and `Notification` models.

### Step 3: Schema Creation

- Create enums for appointment status, user role, and notification status.
- Create indexes and relations.
- Run initial migration locally.

### Step 4: Data Migration

- Read `data/appointments.json`.
- Map JSON appointments into `Appointment` rows.
- Map JSON audit logs into `AuditLog` rows.
- Preserve existing `appointmentId` values.
- Write migration script as an idempotent one-time command.

### Step 5: Testing

- Test appointment creation.
- Test duplicate ID prevention under repeated submissions.
- Test admin login.
- Test dashboard filtering/pagination.
- Test approval and rejection.
- Test notification records and email sending.

### Step 6: Rollback Strategy

- Keep JSON file backup before migration.
- Keep database backup before deployment.
- Deploy database migration before code switch.
- If production errors appear, point app back to previous deployment and restore database backup if writes occurred.

## 8. Production Readiness Checklist

Security:
- Auth.js database sessions enabled.
- Passwords hashed with Argon2id or bcrypt.
- Admin APIs check roles.
- Public and admin rate limits use Redis.
- CSRF and same-origin checks verified.
- CSP added after final external domains are known.
- Secrets stored only in deployment environment.

Performance:
- Dashboard queries are paginated in SQL.
- Metrics use grouped database counts.
- Images use Next optimization or Cloudinary transformations.
- Bundle size reviewed.

Reliability:
- PostgreSQL backups enabled.
- Email failures stored in `notifications`.
- Retry strategy exists for failed notifications.
- Server errors captured by Sentry.
- Structured logs shipped externally.

Monitoring:
- Sentry enabled.
- Log drain enabled.
- Uptime monitor configured.
- Alerts configured for API error rate and email failures.

Accessibility:
- Appointment and admin forms keyboard tested.
- Labels and validation messages verified.
- Contrast checked for TVK crimson/gold surfaces.

SEO:
- Metadata reviewed.
- Sitemap domain updated.
- Robots file updated.
- OG image replaced with final official banner.

Testing:
- Unit tests for validation, ID generation, auth helpers.
- API tests for appointment create/update.
- E2E tests for submit, login, approve, reject, track status.

Deployment:
- Vercel environment variables set.
- Database migrations run.
- Seed admin user created.
- Production smoke test completed.

## 9. Codex Implementation Plan

### Dependencies To Add

```bash
npm install @prisma/client next-auth bcryptjs @upstash/redis @upstash/ratelimit @sentry/nextjs
npm install -D prisma vitest @testing-library/react playwright
```

Optional:

```bash
npm install resend
```

The current implementation uses `fetch` for Resend, so the SDK is optional.

### Files To Create

```text
prisma/schema.prisma
prisma/seed.ts
scripts/migrate-json-to-db.ts
src/lib/prisma.ts
src/lib/repositories/appointments.ts
src/lib/repositories/audit-logs.ts
src/lib/repositories/notifications.ts
src/lib/repositories/users.ts
src/lib/auth-config.ts
src/lib/rbac.ts
src/lib/notification-service.ts
src/lib/rate-limit-redis.ts
src/app/api/auth/[...nextauth]/route.ts
src/app/api/admin/users/route.ts
src/__tests__/validation.test.ts
src/__tests__/appointment-id.test.ts
tests/e2e/appointment.spec.ts
tests/e2e/admin.spec.ts
```

### Files To Modify

```text
src/lib/db.ts
src/lib/auth.ts
src/lib/rate-limit.ts
src/lib/email.ts
src/app/api/appointments/route.ts
src/app/api/appointments/[id]/route.ts
src/app/admin/login/actions.ts
src/app/admin/dashboard/page.tsx
src/app/admin/dashboard/DashboardTable.tsx
src/app/admin/appointments/[id]/page.tsx
README.md
package.json
.env.example
```

### Database Migration Steps

1. Add Prisma schema.
2. Run `npx prisma migrate dev --name init`.
3. Generate Prisma client.
4. Seed admin user from `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`.
5. Run JSON migration script.
6. Switch repository functions from JSON file to Prisma.
7. Remove runtime dependency on `data/appointments.json`.

### Testing Plan

- Unit test Zod schemas.
- Unit test appointment ID generation against mocked repository counts.
- API test unauthenticated admin list returns `401`.
- API test public create returns `201` and creates notification row.
- E2E submit request and track status.
- E2E admin login, approve, and verify status/email notification row.
- E2E reject and verify status/email notification row.

### Deployment Steps

1. Create Neon PostgreSQL database.
2. Configure Vercel project.
3. Set all environment variables.
4. Run Prisma migration against production.
5. Seed first admin user.
6. Deploy application.
7. Submit test appointment.
8. Confirm/reject test appointment.
9. Verify Sentry/logging/email delivery.

### Execution Order For Next Codex Session

1. Install production dependencies.
2. Add Prisma schema and client.
3. Add repository abstraction over Prisma.
4. Replace JSON persistence with Prisma repositories.
5. Add Auth.js with roles.
6. Replace custom auth calls with Auth.js session checks.
7. Add notification table writes and retry-ready email service.
8. Replace in-memory rate limit with Redis-backed limiter.
9. Add migration script for existing JSON data.
10. Add tests and run `npm.cmd run build`, `npm.cmd run lint`, and test suite.
