# Client Flex — Backend

## Overview

The Client Flex backend is a RESTful API built with Node.js, Express.js, and a MySQL-compatible database.

It handles authentication, authorization, business logic, data validation, and database operations.

The backend follows a modular, layered architecture with centralized middleware, validation schemas, and error handling.

Multi-tenant data access is implemented through company-scoped database queries and role-based permissions.

## Technologies and Dependencies

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | — | JavaScript runtime |
| Express.js | ^5.3.0 | REST API development |
| mysql2 | ^3.27.0 | Database connection and SQL queries |
| jsonwebtoken | ^9.0.3 | JWT generation and verification |
| bcrypt | ^6.0.0 | Password hashing |
| zod | ^4.6.7 | Schema-based validation |
| cookie-parser | ^1.4.7 | HTTP cookie parsing |
| cors | ^2.8.6 | Cross-origin request configuration |
| dotenv | ^18.0.10 | Environment variable management |
| nodemon | ^3.1.11 | Automatic server restart during development |

The backend uses ECMAScript Modules (ESM) with `import` and `export`.

## Available npm Scripts

| Command | Description |
|---------|-------------|
| npm run dev | Start the development server with Nodemon |
| npm start | Start the server using Node.js |

## Folder Structure and Architecture

```text
backend/
├── src/
│   ├── config/          # Application configuration
│   ├── database/
│   │   └── schema.sql  # SQL database schema operations
│   ├── middlewares/     # Authentication, authorization and errors
│   ├── modules/
│   │   ├── auth/
│   │   ├── customers/
│   │   ├── health/
│   │   |── tasks/
|   |   ├── employees/
│   ├── utils/           # Shared utilities and custom errors
│   ├── validation/      # Centralized Zod schemas
│   └── server.js        # Application entry point
├── package.json
├── package-lock.json
└── README.md
```

The backend combines modular and layered architecture.

- **Routes:** Define API endpoints and applicable middleware.
- **Controllers:** Process requests and return HTTP responses.
- **Services:** Handle business logic and database queries.
- **Middleware:** Handle authentication, authorization, and errors.
- **Validation:** Define centralized request and JWT schemas.

### Request Lifecycle

```mermaid
flowchart LR
    A[Request] --> R[Routes]
    R --> M[Middleware]
    M --> C[Controller]
    C --> S[Service]
    S <--> D[(Database)]
    C --> B[Response]
```
## Database Structure

Client Flex uses a relational database hosted on TiDB Cloud,
compatible with MySQL.

The database schema is defined in `src/database/schema.sql`.

| Table | Responsibility |
|-------|----------------|
| companies | Registered businesses |
| users | Administrator and employee accounts |
| customers | Customer information and assignments |
| tasks | Task assignments, priorities, and deadlines |
| deals | Sales opportunities |
| notes | Customer notes |
| activities | Business activity records |

### Entity Relationships

```mermaid
erDiagram
    COMPANIES ||--o{ USERS : contains
    COMPANIES ||--o{ CUSTOMERS : owns
    COMPANIES ||--o{ TASKS : owns
    USERS o|--o{ CUSTOMERS : assigned
    USERS ||--o{ TASKS : assigned
    CUSTOMERS o|--o{ TASKS : related
    CUSTOMERS ||--o{ DEALS : has
    CUSTOMERS ||--o{ NOTES : has
    CUSTOMERS ||--o{ ACTIVITIES : has
```

## API Endpoints

Base URL: `http://localhost:5001/api`

### Authentication and Health

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /health | Public |
| POST | /auth/register | Public |
| POST | /auth/login | Public |
| POST | /auth/logout | Session |
| GET | /auth/me | Authenticated |
| PATCH | /auth/password | Admin, Employee (own account, non-demo) |

### Company Settings

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /company/settings | Admin |
| PUT | /company/settings | Admin (non-demo) |

Both endpoints derive the company ID from the authenticated session. PUT
accepts only `name`, `email`, `phone`, `city` and `address`; empty optional
fields are stored as NULL. Invalid or additional fields return 400,
unauthenticated requests 401, forbidden requests 403 and duplicate company
emails 409. Company emails are checked at application level because the
existing schema has no unique constraint; simultaneous writes and existing
registration behavior are not covered by a database uniqueness guarantee.
Login and `/auth/me` also return the current `company_name` without changing
the personal login email. Run `node --test test/companySettings.test.js`
from the backend directory for isolated API tests.

### Tasks

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /tasks | Admin, Employee |
| GET | /tasks/options | Admin |
| GET | /tasks/:id | Admin, Employee |
| POST | /tasks | Admin |
| PUT | /tasks/:id | Admin |
| PATCH | /tasks/:id/status | Admin, Employee |
| DELETE | /tasks/:id | Admin |

### Customers

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /customers | Admin, Employee |
| GET | /customers/options | Admin |
| GET | /customers/:id | Admin, Employee |
| POST | /customers | Admin, Employee |
| PUT | /customers/:id | Admin, Employee |
| DELETE | /customers/:id | Admin |

### Employees

All employee management endpoints require administrator permissions.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /employees | List company employees |
| GET | /employees/:id | Retrieve employee details |
| POST | /employees | Create an employee |
| PUT | /employees/:id | Update employee information |
| PATCH | /employees/:id/status | Activate or deactivate an employee |
| PATCH | /employees/:id/password | Reset employee password |

### Deals Management

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/deals | Admin, Employee |
| GET | /api/deals/options | Admin, Employee |
| GET | /api/deals/:id | Admin, Employee |
| POST | /api/deals | Admin, Employee |
| PUT | /api/deals/:id | Admin, Employee |
| PATCH | /api/deals/:id/stage | Admin, Employee |
| DELETE | /api/deals/:id | Admin |

### Notes Management

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /notes | Admin, Employee |
| GET | /notes/options | Admin, Employee |
| GET | /notes/:id | Admin, Employee |
| POST | /notes | Admin, Employee |
| PUT | /notes/:id | Admin, Employee (own notes only) |
| DELETE | /notes/:id | Admin, Employee (own notes only) |

All endpoints require authentication and company isolation. Employees
can read and create notes only for currently assigned customers, and
edit or delete only notes they authored for those customers. Administrators
can manage any company note. Inaccessible resources return 404; an employee
attempting to modify another author's accessible note receives 403.

Create accepts `title` (2–150 characters), `content` (1–5000 characters),
and a positive integer `customer_id`. Update accepts only title and content.
The service derives company and author from the session. Responses include
customer and author names; list results are newest first. Options returns
`{ customers }` scoped to the caller.

The module follows the routes/controller/service pattern, uses Zod
validation, and checks current assignment and authorship in SQL mutations.
The committed schema includes title and composite customer/author indexes;
verify the live database has these changes before using the endpoints.
Customer deletion remains restricted while related notes exist.

### Activities Management

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /activities | Admin, Employee |
| GET | /activities/options | Admin, Employee |
| GET | /activities/:id | Admin, Employee |
| POST | /activities | Admin, Employee |
| PUT | /activities/:id | Admin, Employee (own activities only) |
| DELETE | /activities/:id | Admin, Employee (own activities only) |

Activities record interactions that already happened. Employees can read
and create for currently assigned customers, and edit/delete only their
own records for those customers. Administrators manage all company records.
Inaccessible resources return 404; modifying another author's accessible
record as an employee returns 403. Author and customer cannot be changed.

Create accepts `title` (2–150 characters), `description` (1–5000),
`type` (call, email, meeting, other), `activity_date` and `customer_id`
(positive integer). Update accepts the same fields except customer_id.
Dates must be UTC ISO 8601 at second precision (e.g.
`2026-01-01T09:00:00Z`) and cannot be in the future. The database stores
activity_date as a UTC DATETIME; the API serializes it back to UTC.
Creation/update timestamps are separate and returned in UTC.

The routes/controller/service module returns customer and author names,
ordered by activity_date DESC then id DESC. Options returns scoped customers
and, for admins, active users plus historical authors. Customer deletion
is restricted when activities exist. Apply the agreed migration to an
existing database before use; the schema file contains the target structure.

### Customer Details

`GET /customers/:id/details` (Admin, Employee) returns the customer,
authorized tasks, deals, notes and activities, and counts for each collection.
The service validates customer access before and after independently querying
the four collections. Admins see all company records; employees see their
assigned customers, assigned tasks/deals and all notes/activities for those
customers. Existing CRUD endpoints and permissions remain unchanged.
Invalid IDs return 400; inaccessible customers return 404.

### Session Revocation

Client Flex uses JWT token versioning to invalidate
previously issued authentication tokens.

- Each user has a `token_version` stored in the database.
- JWTs contain the user's current token version.
- Authentication middleware compares the JWT version
  with the database version on every protected request.
- Password changes, password resets and account deactivation increment
  the token version.
- Revoked tokens receive a 401 Unauthorized response.
- Reactivating an account does not restore revoked tokens.

`PATCH /auth/password` accepts `currentPassword` and `newPassword` (minimum
8 characters, maximum 72 UTF-8 bytes). It verifies the current password and
rejects an identical new password with HTTP 400, without signing the user out.
The account is taken from the authenticated session; the password hash and
token version are updated atomically only if the session version is still
current. Success clears the authentication cookie and revokes all sessions.
Demo accounts are blocked. Attempts are limited to 5 per account and 30 per
IP per 15 minutes (HTTP 429). Run the isolated password-change tests with
`node --test test/authPassword.test.js` from the backend directory.

### Dashboard & Analytics

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | `/api/dashboard?period=30d` | Admin, employee |

Valid periods: `7d`, `30d` (default), `90d`, `all`. Zod rejects other
values with HTTP 400. Authentication and role authorization are required.

The dashboard service runs independently scoped SQL aggregates and bounded
lists, returning company name and customer, task, deal, note and activity
metrics. Administrators receive company-wide metrics and employee counts
(excluding administrators). Employees see assigned customers, tasks and deals,
and notes/activities for currently assigned customers. Employee statistics
are omitted from employee responses.

- Current totals, status/stage counts, open pipeline, completion rate, and
  employee counts do not depend on the period.
- Overdue tasks are pending with due dates before the current UTC date;
  upcoming tasks are the next five pending tasks due today or later.
- New customers use `created_at`; activity analytics use UTC `activity_date`.
- Won deal value and win rate use `closed_at` and current won/lost stages.
  Win rate = won / (won + lost); won value is not collected revenue.
- Periods include the current UTC calendar day through the request time.
  All-time metrics have no lower date bound; trends show the latest 24
  calendar months, including the current month. Other periods use daily buckets.
- Missing buckets/categories and empty aggregates return zero. The five
  most recent activities are independent of the period.

No database migration is required.

### Contact Form

`POST /api/contact` is public. It validates `name`, `email`, optional
`company` and `message` with Zod, and submits a plain-text email using
the Resend REST API through Node.js fetch. The visitor is the Reply-To;
the sender and recipient are configured on the backend. Messages are not
stored in the database.

The fixed-window limit is 5 attempts per IP and 20 total attempts per
15 minutes per server process. Excess requests return 429 with Retry-After.
The limiter resets on restart; configure trusted proxies carefully before
deployment. Validation errors return 400, missing email configuration 503,
and provider/network failures 502.

Add these values to the backend `.env` (see `.env.example`):

```env
RESEND_API_KEY=re_your_api_key
CONTACT_FROM_EMAIL="Client Flex <onboarding@resend.dev>"
CONTACT_TO_EMAIL=your-account-email@example.com
```

Replace the recipient with your own Resend account email for development.
For custom senders, verify a domain you control in Resend and use an
address on that domain. See [Resend setup](https://resend.com/docs/dashboard/domains/introduction)
and [API key permissions](https://resend.com/docs/dashboard/api-keys/permissions).
Use a sending-access key and never expose it in the frontend.

Test the contact form with your permitted Resend recipient. A successful API response means Resend accepted the request, not that delivery is confirmed.

## Installation and Configuration

Install the backend dependencies from the project root:

```bash
cd backend
npm install
```

Create a `.env` file containing the required configuration:

- Server port.
- Database host, port, name, and credentials.
- JWT secret.
- Allowed frontend origin.

For a new database, initialize it using `src/database/schema.sql`. For an existing TiDB instance, use its current schema; do not rerun the creation script.

Start the development server:

```bash
npm run dev
```

Verify server availability using:

`GET http://localhost:5001/api/health`

Never commit environment files or sensitive credentials.

For general project information, refer to the [Root README](../README.md).

## Production (Render Free)

Use Node.js 24.x, root directory `backend`, build command `npm ci --omit=dev`,
start command `npm start`, and health check `/api/health`. Render supplies `PORT`;
the server binds to `0.0.0.0`. Configure the variables in `.env.example` in
Render, using `NODE_ENV=production`, the exact HTTPS Vercel origin in
`CLIENT_URL`, and a randomly generated JWT secret of at least 32 bytes.
TLS uses Node's trusted CAs and verifies the TiDB hostname. The bounded pool
keeps at most two idle connections, expires idle connections after 60 seconds,
and returns a sanitized 503 on temporary connectivity failures. Writes are
never automatically retried.

Production requires a configured Resend sender, recipient, API key and
`DEMO_COMPANY_ID`. The latter is the existing fictional demo company's numeric
ID, not a user ID. Do not publish demo credentials until the ID is verified.
There is no tracked seed script: prepare a separate fictional company and
administrator/employee records through the existing application before enabling
read-only demo protection. Demo users cannot mutate any authenticated resource.
Public registration requires `acknowledgedEducationalUse: true` and normal
company administrators retain their existing permissions.

Login is limited to 10 requests/IP and 30/account per 15 minutes (300 global);
registration to 3/IP and 30 global per hour; contact to 5/IP and 20 global per
15 minutes. The limits are in-memory, reset on restart, and assume a single
instance. `TRUST_PROXY_HOPS` defaults to 0: only change it after verifying
the precise Render/Vercel proxy chain and that spoofed forwarded addresses
cannot bypass limits. With 0, clients may share one proxy-IP bucket.
Production mutations require the configured Origin header; local non-browser
requests may omit it. Cookies are HttpOnly, SameSite=Lax and Secure in production.

Per-company creation limits: 10 employees (including inactive employees),
100 customers, 200 tasks, 200 deals, 500 notes and 500 activities. Concurrent
creation of the same resource in one company is serialized by rejecting the
second in-flight creation with 429. These are single-process protections.

Account and data deletion requests arrive through the contact form. Verify
ownership before manually deleting a company and dependent records in a
transaction; never delete another tenant's records. No automatic retention
period is promised. Dashboard and task overdue comparisons use UTC dates.

Do not commit secrets, and confirm TiDB access, provider quotas, Resend
delivery and proxy/cookie behavior on the deployed service before public use.
