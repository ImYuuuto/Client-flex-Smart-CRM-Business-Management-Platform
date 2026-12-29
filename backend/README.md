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
- Password resets and account deactivation increment
  the token version.
- Revoked tokens receive a 401 Unauthorized response.
- Reactivating an account does not restore revoked tokens.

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

The fixed-window limit is 5 attempts per IP and 100 total attempts per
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

Run `npm test` from `backend/` to test the contact endpoint with mocked Resend responses; no email credentials or database connection are needed.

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

Initialize the database using `src/database/schema.sql`.

Start the development server:

```bash
npm run dev
```

Verify server availability using:

`GET http://localhost:5001/api/health`

Never commit environment files or sensitive credentials.

For general project information, refer to the [Root README](../README.md).
