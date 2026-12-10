# Job Application Tracker

A web application for organizing and tracking job applications in one
place. It helps users manage their application pipeline, monitor
progress, and keep important information about each opportunity.

## 1. What does the project do?

Job Application Tracker helps users keep track of the jobs they apply
for instead of managing applications across spreadsheets, notes, or
emails.

The main workflow is organized as a Kanban board with four application
statuses:

- **Applied** --- applications that have been submitted.
- **Interview** --- applications that have progressed to an interview.
- **Offer** --- applications where an offer has been received.
- **Rejected** --- applications that were rejected.

Users can manage job records and follow their application progress.

### Main features

- **Authentication:** Sign up, log in, and log out.
- **Kanban Board:** View applications grouped by status.
- **Drag and Drop:** Move a job card between status columns.
- **Job Management:** Add, view, update, and delete job applications.
- **Job Details:** View the information saved for a specific
  application and update it from the details experience.
- **Statistics:** View application totals and a breakdown by status.
- **Responsive UI:** Layouts designed to work across different screen
  sizes.
- **Light and Dark Mode:** Theme support across the application.

## 2. Technologies and tools

Area Technology

---

Framework Next.js (App Router)
UI library React
Language TypeScript
Package manager pnpm
Styling Tailwind CSS
Backend / Database Supabase
Authentication Supabase Auth
Data fetching and caching TanStack Query
HTTP client Axios
Form management React Hook Form
Validation Zod
Drag and Drop dnd-kit
Charts Recharts
UI components shadcn/ui components
Notifications Sonner (shadcn/ui)
Icons Lucide React

## 3. Installation

Clone the repository, open its folder, and install dependencies:

```bash
pnpm install
```

### Run the development server

Start the local development server with:

```bash
pnpm dev
```

Then open:

<http://localhost:3000>

## 4. Live deployment

The project is deployed on Vercel.

**Production URL:** `ADD_YOUR_VERCEL_URL_HERE`

## 5. Project structure

The project uses the Next.js App Router inside `src/app` and organizes
reusable UI and feature-specific code under `src`.

A high-level view of the structure discussed during development:

```text
project-root/
├── public/                         # Static assets
├── src/
│   ├── app/
│   │   ├── (auth)/                 # Authentication pages (route group)
│   │   ├── (dashboard)/            # Protected application pages
│   │   │   ├── board/              # Kanban board
│   │   │   ├── stats/              # Application statistics
│   │   │   ├── jobs/               # Job-related pages
│   │   │   └── layout.tsx          # Shared dashboard layout / route protection
│   │   └── api/
│   │       └── jobs/               # Jobs API endpoints
│   ├── components/
│   │   └── providers/
│   │       └── query-provider/     # TanStack Query provider
│   ├── features/
│   │   ├── auth/                   # Authentication feature
│   │   ├── jobs/
│   │   │   ├── hooks/              # Job queries and mutations
│   │   │   ├── schemas/            # Job validation schemas
│   │   │   ├── services/           # Job API and service functions
│   │   │   └── types/              # Job-related TypeScript types
│   │   └── stats/                  # Statistics feature
│   └── ...
├── .env.local                      # Local environment variables (not committed)
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## 6. The jobs API includes these endpoints:

Method Endpoint Purpose

---

GET `/api/jobs` Retrieve jobs
POST `/api/jobs` Create a job
GET `/api/jobs/[id]` Retrieve one job
PATCH `/api/jobs/[id]` Update a job
DELETE `/api/jobs/[id]` Delete a job

The database stores each job with a user association. Review the current
Supabase Row Level Security (RLS) policies and API authorization before
changing data access or security behavior.
