# Job Application Tracker

A web application for organizing and tracking job applications in one
place. It helps users manage their application pipeline, monitor
progress, and keep important information about each opportunity.

> **Project status:** This README describes the current project
> architecture and features based on the implementation discussed so
> far. The folder tree is intentionally high-level; check the repository
> for the exact, latest file structure.

## 1. What does the project do?

Job Application Tracker helps users keep track of the jobs they apply
for instead of managing applications across spreadsheets, notes, or
emails.

The main workflow is organized as a Kanban board with four application
statuses:

-   **Applied** --- applications that have been submitted.
-   **Interview** --- applications that have progressed to an interview.
-   **Offer** --- applications where an offer has been received.
-   **Rejected** --- applications that were rejected.

Users can manage job records and follow their application progress.

### Main features

-   **Authentication:** Sign up, log in, and log out.
-   **Kanban Board:** View applications grouped by status.
-   **Drag and Drop:** Move a job card between status columns.
-   **Job Management:** Add, view, update, and delete job applications.
-   **Job Details:** View the information saved for a specific
    application and update it from the details experience.
-   **Statistics:** View application totals and a breakdown by status.
-   **Responsive UI:** Layouts designed to work across different screen
    sizes.
-   **Light and Dark Mode:** Theme support across the application.

## 2. Technologies and tools

  Area                        Technology
  --------------------------- ----------------------
  Framework                   Next.js (App Router)
  UI library                  React
  Language                    TypeScript
  Package manager             pnpm
  Styling                     Tailwind CSS
  Backend / Database          Supabase
  Authentication              Supabase Auth
  Data fetching and caching   TanStack Query
  HTTP client                 Axios
  Form management             React Hook Form
  Validation                  Zod
  Drag and Drop               dnd-kit
  Charts                      Recharts
  UI components               shadcn/ui components
  Notifications               Sonner (shadcn/ui)
  Icons                       Lucide React

> The dependencies listed above reflect the project stack discussed
> during development. The repository's `package.json` is the source of
> truth for exact installed versions and any later changes.

## 3. Getting started

### Prerequisites

Make sure the following tools are installed:

-   Node.js (use a version compatible with the project's Next.js
    version).
-   pnpm.
-   Access to the project's Supabase project and its environment
    configuration.

### Installation

Clone the repository, open its folder, and install dependencies:

``` bash
pnpm install
```

### Environment variables

Create a `.env.local` file in the project root and configure the
Supabase values required by the application.

The Supabase client currently uses these public environment variable
names:

``` env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Use the actual values from the project's Supabase dashboard. Do not
commit `.env.local` or expose secret keys in source code, screenshots,
or documentation.

If the application requires additional environment variables, check the
existing environment validation/configuration and deployment settings in
the repository.

### Run the development server

Start the local development server with:

``` bash
pnpm dev
```

Then open:

<http://localhost:3000>

The development server supports hot reloading while you work on the
project.

### Other useful commands

``` bash
# Create a production build
pnpm build

# Run the production build locally
pnpm start

# Run linting, if the script is configured
pnpm lint
```

Check `package.json` for the exact scripts available in the current
repository.

## 4. Live deployment

The project is deployed on Vercel.

**Production URL:** `ADD_YOUR_VERCEL_URL_HERE`

Replace the placeholder above with the project's actual Vercel
deployment URL.

Deployment environment variables must also be configured in the Vercel
project settings. A local `.env.local` file is not automatically
uploaded to Vercel.

## 5. Project structure

The project uses the Next.js App Router inside `src/app` and organizes
reusable UI and feature-specific code under `src`.

A high-level view of the structure discussed during development:

``` text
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

> This is an orientation map, not a guaranteed exhaustive file listing.
> Route-group names and feature folders can change as the project
> evolves. Check the actual `src` directory before relying on a path or
> adding new files.

### Important architecture notes

-   **`src/app`** contains routes, layouts, and API route handlers.
-   **`src/features`** groups code by business feature instead of
    putting all application logic in one global folder.
-   **Feature hooks** connect UI components to data-fetching and
    mutation logic.
-   **Feature services** handle communication with the API.
-   **Feature schemas** define input validation.
-   **`src/components`** contains shared UI components and
    application-wide providers.

## 6. Data flow overview

The application uses a layered approach for job data:

1.  A page or component calls a feature hook, such as `useJobs()`.
2.  The hook uses TanStack Query to manage fetching, caching, and
    updates.
3.  The feature service communicates with the application's API.
4.  The API route handles the request and interacts with Supabase.
5.  The response is returned to the UI, where TanStack Query updates the
    relevant cached data.

The jobs API includes these endpoints:

  Method   Endpoint           Purpose
  -------- ------------------ ------------------
  GET      `/api/jobs`        Retrieve jobs
  POST     `/api/jobs`        Create a job
  GET      `/api/jobs/[id]`   Retrieve one job
  PATCH    `/api/jobs/[id]`   Update a job
  DELETE   `/api/jobs/[id]`   Delete a job

The database stores each job with a user association. Review the current
Supabase Row Level Security (RLS) policies and API authorization before
changing data access or security behavior.

## 7. Important development notes

-   Use **pnpm** for installing dependencies and running scripts.
-   Follow the existing feature-based folder organization.
-   Reuse existing hooks, services, schemas, and shared components
    before creating new abstractions.
-   Keep API/database logic separate from presentation components.
-   Preserve the existing TanStack Query keys and cache-update behavior
    when modifying job mutations.
-   Validate user input with the existing Zod schemas.
-   Never commit `.env.local`, Supabase secrets, or other credentials.
-   Check `package.json`, the actual source tree, and the Supabase
    configuration before assuming a dependency, route, or environment
    variable exists.

## 8. Before contributing

When starting work on this project:

1.  Read this README.
2.  Review `package.json` to understand the available scripts and exact
    dependencies.
3.  Inspect the relevant route under `src/app`.
4.  Find the related feature code under `src/features`.
5.  Follow the existing implementation patterns instead of introducing a
    separate architecture.
6.  Test the change locally with `pnpm dev` and run the relevant checks
    before submitting it.
