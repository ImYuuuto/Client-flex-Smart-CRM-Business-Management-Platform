# Client Flex — Frontend

## Overview

Client Flex is a Single Page Application (SPA) built with React, Vite,
and Tailwind CSS. It provides administrators and employees with an
interface for managing customers and tasks according to their permissions.

The frontend follows a feature-based architecture with centralized API
communication, reusable components, and global state management.

## Technologies and Dependencies

| Technology       | Version | Purpose                        |
| ---------------- | ------- | ------------------------------ |
| React            | ^19.3.1 | Component-based UI development |
| Vite             | ^8.4.5  | Development and build tool     |
| Tailwind CSS     | ^4.3.5  | Interface styling              |
| React Router DOM | ^7.18.8 | Routing and navigation         |
| Zustand          | ^5.1.0  | Global state management        |
| Axios            | ^1.22.0 | REST API communication         |
| Zod              | ^4.6.7  | Input validation               |
| Recharts         | ^3.11.3 | Responsive analytics charts    |
| Lucide React     | ^1.94.0 | Interface icons                |
| Sonner           | ^2.0.8  | Global toast notifications     |
| Oxlint           | ^1.98.0 | Static code analysis           |

## Folder Structure

```text
frontend/
├── public/             # Public static resources
├── src/
│   ├── api/            # Centralized API configuration
│   ├── app/            # Routing and application layouts
│   ├── assets/         # Images and branding resources
│   ├── features/       # Business modules
│   ├── shared/         # Reusable components and utilities
│   ├── index.css       # Global styles
│   └── main.jsx        # Application entry point
├── .gitignore
├── .oxlintrc.json
├── frontendnotes.md
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Feature-Based Architecture

The application is organized into independent business features:
authentication, tasks, customers, employees, deals, notes, activities, and dashboard.

Each feature separates its interface, state management, and API logic.

### Example: Tasks Module

```text
features/tasks/
├── components/         # Feature-specific UI components
│   ├── TaskFilters.jsx
│   ├── TaskForm.jsx
│   ├── TaskModal.jsx
│   ├── TaskStats.jsx
│   └── TaskTable.jsx
├── pages/              # Feature coordination
│   └── Tasks.jsx
├── services/           # API requests
│   └── taskService.js
└── stores/             # Global state and actions
    └── taskStore.js
```

### Architecture Diagram

```mermaid
flowchart TD
    P[Feature Page]
    C[UI Components]
    S[Zustand Store]
    V[Feature Service]
    A[Axios Instance]
    B[Backend REST API]

    P <-->|Props and Callbacks| C
    P <-->|State and Actions| S
    S <--> V
    V <--> A
    A <-->|HTTP / JSON| B
```

## Available npm Scripts

| Command         | Description                   |
| --------------- | ----------------------------- |
| npm run dev     | Start the development server  |
| npm run build   | Generate the production build |
| npm run lint    | Analyze source code           |
| npm run preview | Preview the production build  |

## Components and Layouts

The application separates shared components from feature-specific
components to reduce duplication and maintain consistency.

### Application Layouts

| Layout          | Responsibility                                      |
| --------------- | --------------------------------------------------- |
| PublicLayout    | Public pages with Navbar and Footer                 |
| DashboardLayout | Protected pages with Sidebar, Breadcrumb and Footer |

Both layouts use React Router's `Outlet` to render nested pages.

### Shared Components

- `Navbar`: Public navigation and authentication links.
- `Sidebar`: Dashboard navigation and logout.
- `Breadcrumb`: Route-aware navigation with links to parent pages and the current page marked with `aria-current`.
- `Footer`: Shared application footer.
- `Logo`: Reusable branding component with light, dark, and icon variants.
- `AppToaster`: One responsive, dismissible notification container mounted in `main.jsx`.
- `shared/skeletons/`: Reusable Tailwind placeholders for tables, statistics,
  cards, charts, pipelines and timelines. Skeletons have accessible loading
  labels and pulse only when reduced motion is not requested.

Protected page paths, labels, sidebar icons and role restrictions are defined in
`src/app/dashboardRoutes.js`. The breadcrumb uses that configuration and the
existing customer details store to show the loaded customer name, falling back
to "Customer details" during loading or errors without additional API requests.

Dashboard and customer details use page-specific skeleton layouts. CRM list
stores track `hasLoaded` (including successful empty responses) alongside
`loading`, so initial requests show skeletons and background refreshes keep
the existing content visible. Errors retain their retry UI, and session cleanup
resets the loading state. Form submission indicators remain unchanged.

### Notifications

`src/utils/notifications.js` provides success, error, warning and informational
notifications. Feature stores call `notifyMutation` around user-triggered API
mutations; the contact form uses the same helper directly. Customer details
reuse those store actions. Structured API errors are shown when safe, with
rate limits presented as warnings. Inline form validation and read errors
remain in their existing components. Background reads do not create toasts;
session generation checks suppress late notifications and session cleanup
dismisses existing ones.

### Feature Components

The Tasks and Customers modules use dedicated forms, tables,
modals, filters, and statistical cards.

Pages coordinate these components through props and callbacks,
keeping presentation separate from state management and API logic.

### Role-Based Rendering

Interface actions and available filters are displayed according
to the user's role and permissions.

Frontend route guards improve navigation and user experience,
while the backend remains responsible for enforcing authorization.

### Personal Security Settings

`/settings/security` is available to administrators and employees through
the Settings navigation item. The reusable Settings layout hosts a password
change form using the shared visibility input and Zod validation. The
auth store calls `PATCH /auth/password`, clears session data on success,
then shows a confirmation toast while the protected route redirects to
login. An incorrect current password stays on the form; demo accounts
cannot submit changes.

### Company Settings

The admin-only `/settings/company` page loads and updates company contact
information through the settings service and Zustand store. It supports
saving, resetting unsaved edits, inline validation, skeletons, retry and
toasts. Demo administrators can view but cannot edit company information.
Successful updates synchronize the company name in the auth and dashboard
stores; the settings store clears on logout.

### Notes Management

The protected `/notes` page is available to administrators and employees.
It displays customer notes in a responsive card grid with text search,
customer filtering, create/edit dialogs, and delete confirmation.

Administrators can manage all company notes; employees see notes for
assigned customers and can modify only their own. Customer and author
are immutable after creation. Server permissions remain authoritative.

The `features/notes/` module separates components, page, Axios service,
Zustand store, and Zod validation. Successful mutations update local state;
session cleanup resets the store and ignores stale responses.

### Activities Management

The protected `/activities` page displays completed customer interactions
in a reusable timeline grouped by local calendar date. Statistics cover
all accessible activities; combined filters cover text, type, customer,
inclusive date range and author (administrators only).

Administrators manage company activities; employees can read and create
for assigned customers, and change only their own activities on those
customers. The create/edit form uses separate Zod validation and converts
local date/time to UTC for the API. Customer and author are immutable.
The Zustand store synchronizes mutations and clears data on session cleanup.

### Customer Details

The protected `/customers/:id` route is opened from the Customers table.
It includes customer information, authorized record counts, and Tasks,
Deals, Notes and Activities tabs. Existing tables, cards, timelines,
forms and modals are reused; related record forms lock the customer.

`customerDetailsStore` loads the aggregate endpoint and refreshes after
mutations. Each tab uses the existing feature store and API service;
assignment options come from the customer store. Existing stores update
their records, and the details store guards against stale navigation/session
responses. Existing API permissions apply in all tabs.

## UI Design and Branding

Client Flex uses Tailwind CSS and Lucide React to maintain
a consistent visual identity across public and dashboard pages.

### Color Palette

| Color     | Hex     | Usage                           |
| --------- | ------- | ------------------------------- |
| Slate 950 | #020617 | Navigation and dark backgrounds |
| Sky 300   | #7DD3FC | Highlights and active elements  |
| Sky 600   | #0284C7 | Primary actions                 |
| White     | #FFFFFF | Light backgrounds and contrast  |
| Slate 500 | #64748B | Secondary text                  |

### Branding

Branding assets are stored in `src/assets/branding/`.

The reusable `Logo` component supports light, dark, and icon
variants. The application also includes a custom favicon.

### Dashboard & Analytics

The protected `/dashboard` route is the default destination after login.
It is lazy-loaded and displays current CRM totals, period-based analytics with Recharts, upcoming
tasks, recent activities, and links to related modules. Employee statistics
and the employee management shortcut are available only to administrators.

The dashboard uses the existing Axios instance through `dashboardService`
and `dashboardStore`. Period changes and refreshes fetch fresh data; request
versions and session cleanup prevent outdated responses from restoring state.
The period selector supports 7, 30, 90 days and all time. Charts use UTC
calendar buckets; all-time trends show the latest 24 months.

### Contact Form

The public `/contact` page uses local React state, Zod validation and the
existing Axios instance to submit messages to `POST /api/contact`. It
displays validation and request feedback, disables submission while sending
and clears fields only after acceptance by the backend. No additional
frontend environment variables or Zustand store are required.

## Installation and Configuration

Navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the development server:

```bash
npm run dev
```

The application is accessible at `http://localhost:5173`.

The backend must be running for authentication and API operations.

For general project information, refer to the [Root README](../README.md).

## Production (Vercel Hobby)

Use Node.js 24.x, root directory `frontend`, install command `npm ci`,
build command `npm run build`, output directory `dist`, and
`VITE_API_URL=/api`. Replace the placeholder Render hostname in `vercel.json`
with the actual backend hostname before deployment. The API rewrite precedes
the SPA fallback, keeping authentication requests same-origin; verify login,
cookie persistence and direct route refresh after deployment.

The auth store distinguishes expired sessions from temporary backend failures
and offers retry while Render wakes up. Shared demo accounts are read-only.
Registration requires the educational acknowledgment, and the shared footer
links to the public `/privacy` page. Local configuration is documented in
`.env.example`. No backend secrets belong in Vite variables.
