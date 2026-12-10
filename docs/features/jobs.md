# Jobs Feature

## Purpose

Manage a user's job applications and track progress through a Kanban board. These are the approved Jobs Feature requirements and business decisions. This document records current implementation separately from the target so that requirements are not mistaken for completed work.

## Agreed Job Fields

| Field | Requirement |
| --- | --- |
| `id` | UUID primary key. |
| `user_id` | UUID referencing `auth.users(id)`; deleting the user cascades to their jobs. |
| `job_title` | Required. |
| `company` | Required. |
| `job_url` | Optional. |
| `location` | Optional. |
| `employment_type` | Optional. |
| `status` | Required; defaults to `Applied`. |
| `applied_date` | Required; defaults to the current date. Past dates are allowed. |
| `description` | Optional. |
| `resume_path` | Optional; stores only the Storage object path, not a public URL or file contents. |
| `created_at` | Timestamp. |
| `updated_at` | Timestamp, maintained automatically on updates. |

## Allowed Values

Statuses:

- `Applied`
- `Interview`
- `Offer`
- `Rejected`

There is no `Saved` status.

Employment types:

- `Full-time`
- `Part-time`
- `Contract`
- `Internship`
- `Freelance`

## Business Decisions

- Each job can have its own CV.
- Do not add interview history or interview details.
- Do not add interview date or interview type.
- Follow-up reminders are out of scope for now.
- New jobs default to `Applied`.

## Backend Design

- The feature uses Supabase REST/Data API through the existing cookie-aware server client. The thin Jobs Route Handlers delegate to feature services instead of duplicating data-access logic.
- Authenticated user identity is obtained from Supabase Auth; callers cannot choose another `user_id`.
- RLS is the database authorization boundary for jobs and resume files.
- CVs are stored in the private `job-resumes` bucket. Object keys follow `{user_id}/{job_id}/{random-id}-{safe-filename}`; `resume_path` stores this key.
- The private bucket and Storage service do not impose file size or MIME limits. The Add Job and resume API flows enforce the Stitch requirement of PDF files up to 5 MB.
- Replacing a CV updates `resume_path` and attempts to remove the old object. The upload result reports if old-file cleanup failed.
- Deleting a job removes its row and then attempts to remove its CV. `deleteJob` reports a cleanup failure; storage and Postgres cannot share an atomic transaction.
- Deleting a CV removes the Storage object and clears the matching `resume_path`. If the database update fails after removal, the service reports that inconsistency.

## Current Implementation Status — Verified 2026-12-05

Inspected the live Supabase project with read-only Supabase MCP calls before applying backend changes. Project URL: `https://kskeihufdsuhnjwyvlcv.supabase.co`, confirming project reference `kskeihufdsuhnjwyvlcv`.

### Database

- `public.jobs`: exists; table and columns were inspected before changes.
- Columns: `id uuid`, `user_id uuid`, `job_title text`, `company text`, `job_url text`, `location text`, `employment_type text`, `status text`, `applied_date date`, `description text`, `resume_path text`, `created_at timestamptz`, `updated_at timestamptz`.
- Defaults: generated UUID for `id`; `Applied` for `status`; current date for `applied_date`; 
ow()` for timestamps.
- Existing primary key, four-value status check, and `user_id` foreign key to `auth.users(id) ON DELETE CASCADE` were retained.
- `public.set_updated_at()` and `set_jobs_updated_at` were retained. The function updates `updated_at` before each row update.
- Added employment-type CHECK constraint for the five agreed values, while allowing NULL.
- Added `jobs_user_status_applied_date_idx` on `(user_id, status, applied_date DESC)` for per-user Kanban/status queries.
- Added `jobs_user_applied_date_idx` on `(user_id, applied_date DESC)` for per-user date ordering.
- Enabled RLS on `public.jobs`.
- Added `jobs_select_own`, `jobs_insert_own`, `jobs_update_own`, and `jobs_delete_own` policies for `authenticated`; each enforces `auth.uid() = user_id`. UPDATE has both USING and WITH CHECK clauses.

### Storage

- Created the private `job-resumes` bucket.
- Added SELECT, INSERT, UPDATE, and DELETE policies on `storage.objects` scoped to the bucket and the authenticated user's first path segment.
- No public access policy exists for this bucket.

### Application Integration

- `src/types/database.ts` defines the typed Jobs table shape and allowed value unions.
- `src/features/jobs/types/job.ts` exposes the client-safe feature-level Job types (`Job`, `JobRow`, `JobStatus`, `EmploymentType`, `JobsQuery`, and `DeleteJobResult`).
- `src/features/jobs/schemas/job.schema.ts` validates create/update inputs, required title/company, UUID IDs, allowed status/employment type, URLs, and ISO dates. Past applied dates are valid. The schema does not allow callers to set `user_id`, timestamps, or `resume_path` directly.
- `src/features/jobs/services/jobs.service.ts` implements authenticated list/get/create/update/delete operations using the existing server client. RLS remains authoritative; services also scope lookups and mutations by the current user's ID.
- `src/features/jobs/services/resumes.service.ts` implements per-job upload/replacement and deletion. It verifies ownership, builds user/job-scoped paths, stores paths in `jobs.resume_path`, and reports non-atomic cleanup issues.
- `src/lib/auth/require-current-user.ts` centralizes authenticated-user validation.
- Existing browser/server client return types were connected to the new `Database` type.
- `src/lib/axios.ts` exports a shared Axios instance for same-origin Next.js API requests, with `/api` as its base URL and JSON/no-store defaults.
- `src/features/jobs/services/jobs.api.ts` implements the initial frontend API client setup with `JobsApiError`, the internal `requestJson<T>` helper, and `fetchJobs()` targeting `GET /api/jobs` through the shared Axios instance (supporting query filters/sorting and `AbortSignal`). It also implements `fetchJobById(id, options?)`, targeting `GET /api/jobs/{id}` with an encoded ID and optional `AbortSignal`.
- The Kanban board is implemented under `src/features/board`. The Add Job dialog is implemented in `src/features/jobs/components/add-job-dialog.tsx`; it creates an application through the existing Jobs API and invalidates the user's jobs query.
- Job cards link to `/jobs/[id]`. The details page uses the existing `useJob` query, and its inline Edit mode reuses the Add Job form fields and `jobCreateSchema` while adding the existing status options. The existing PATCH API and `useUpdateJob` mutation save edits and refresh both list and details queries.
- Optional resume uploads use `POST /api/jobs/{id}/resume`, which validates a PDF up to 5 MB and delegates ownership and Storage operations to the existing resume service. The private bucket remains unchanged; these checks are enforced by the Route Handler and client form.
- Resume view/download actions request short-lived signed URLs through `GET /api/jobs/{id}/resume`; the server service verifies the authenticated user owns the job before issuing a URL. Edit mode preserves the current file unless a replacement is selected; replacement uses the existing upload and cleanup flow.

### Migration

- Local SQL source: `supabase/migrations/20261205065318_jobs_backend_security_and_resume_storage.sql`.
- Applied to the verified Supabase project using Supabase MCP as `jobs_backend_security_and_resume_storage`.
- The migration is additive: it retained the inspected table/function/trigger and did not modify or delete rows.

## Verification

Re-check the live project before future backend changes. Verify migrations and RLS against Supabase, and run project type-check/lint commands after code changes. Never infer security from client-side user filters alone.

For the Jobs backend, Route Handlers, and initial API client setup, `pnpm lint` and an isolated TypeScript check of the database types, Jobs feature TypeScript files (including `src/features/jobs/services/jobs.api.ts` and `src/features/jobs/types/job.ts`), Supabase clients, and the Jobs Route Handlers (`src/app/api/jobs/route.ts` and `src/app/api/jobs/[id]/route.ts`) passed. A full project TypeScript check remains blocked by `.next/dev/types/validator.ts` references to empty App Router placeholder pages (`(auth)/signup/page.tsx`, `(dashboard)/board/page.tsx`, `(dashboard)/jobs/[id]/page.tsx`, `(dashboard)/stats/page.tsx`, `(marketing)/page.tsx`, and `(dashboard)/layout.tsx`); no Jobs errors were reported. No authenticated end-to-end CRUD, `fetchJobs()` browser call, or Storage upload was run.





## Frontend API Client

The client-side Jobs API service is implemented at `src/features/jobs/services/jobs.api.ts`:

- Uses the shared Axios instance from `src/lib/axios.ts` for same-origin requests under `/api`; request defaults include credentials and `Cache-Control: no-store` to match the Route Handlers' private, no-store response contract.
- Internal `requestJson<T>` unwraps `{ "data": ... }` responses and maps non-2xx `{ "error": { "code", "message", "details"? } }` payloads (or malformed responses) into a typed `JobsApiError` (`status`, `code`, `message`, `details`).
- `fetchJobs(query?: JobsQuery, options?: { signal?: AbortSignal })` calls `GET /api/jobs` with optional `status`, `orderBy`, and `ascending` query parameters and passes through an optional `AbortSignal`.
- `fetchJobById(id: string, options?: FetchJobsOptions)` calls `GET /api/jobs/{id}`, URL-encodes the ID, and passes through an optional `AbortSignal`.
- `createJob`, `uploadJobResume`, `getJobResumeUrl`, `updateJob`, and `deleteJob` are implemented. The update mutation updates the detail cache and invalidates both the user's job list and the selected job query after success.

## Add Job Dialog

- The board's Add Job action opens the Stitch-matched modal using the shared accessible Radix Dialog primitives in `src/components/ui/dialog.tsx`. Those primitives provide dialog behavior and overlay positioning; the Add Job feature owns the panel width, spacing, header, form grid, resume picker, and footer styling.
- The form validates with `jobCreateSchema`, defaults the applied date to the user's local current date, and relies on the backend default status (`Applied`). Successful creation refreshes the board data and reports the outcome through the shared Sonner toaster. Update and Delete use the same notification system with safe error messages. Kanban status updates stay optimistic and silent on success; failures toast once and use the mutation rollback.
- Resume attachment is optional. The form accepts PDF files up to 5 MB; the Route Handler checks file name/type and size before calling the existing user-scoped Storage service. A resume upload failure is reported after the application itself has been saved.
- The Details page Delete action opens a compact confirmation using the same shared Dialog primitives. Its destructive button uses the existing delete mutation, disables duplicate submissions, shows an inline spinner while deleting, and reports failures in the dialog.

## Collection API

The Jobs collection Route Handler is implemented at `src/app/api/jobs/route.ts`.

- `GET /api/jobs` lists the authenticated user's jobs through `getJobs()`.
- Optional query parameters: `status` (one of the four allowed statuses), `orderBy` (`applied_date`, `created_at`, or `updated_at`), and `ascending` (`true` or `false`). Defaults remain the service defaults: `applied_date` descending.
- `POST /api/jobs` accepts a JSON object validated by `jobCreateSchema` and creates a job through `createJob()`. The current user's ID is assigned by the service, never accepted from the body.
- Successful responses use `{ "data": ... }`; GET returns 200 and POST returns 201.
- Errors use `{ "error": { "code": "...", "message": "...", "details"?: [...] } }`. Invalid JSON and validation errors return 400, missing/invalid authentication returns 401, and unexpected failures return a generic 500 response.
- Responses are marked `private, no-store` because they contain user-specific data.

## Item API

The individual Job Route Handler is implemented at `src/app/api/jobs/[id]/route.ts`.

- `GET /api/jobs/[id]` validates the `id` route parameter with `jobIdSchema` and delegates to `getJobById()`, which enforces authenticated user ownership.
  - Returns `200` with `{ "data": job }` when found.
  - Returns `400` (`VALIDATION_ERROR`) for an invalid UUID `id`.
  - Returns `401` (`UNAUTHENTICATED`) when authentication is missing or invalid.
  - Returns `404` (`NOT_FOUND`) when no matching job exists for the authenticated user.
  - Returns `500` (`INTERNAL_SERVER_ERROR`) on unexpected failures.
- `PATCH /api/jobs/[id]` validates the `id` route parameter with `jobIdSchema`, parses the JSON body, and delegates to `updateJob()` (which validates the partial payload with `jobUpdateSchema` and enforces authenticated user ownership).
  - Returns `200` with `{ "data": job }` when updated.
  - Returns `400` (`INVALID_JSON` or `VALIDATION_ERROR`) for malformed JSON, an invalid UUID `id`, or invalid/empty update payloads.
  - Returns `401` (`UNAUTHENTICATED`) when authentication is missing or invalid.
  - Returns `404` (`NOT_FOUND`) when no matching job exists for the authenticated user.
  - Returns `500` (`INTERNAL_SERVER_ERROR`) on unexpected failures.
- `DELETE /api/jobs/[id]` validates the `id` route parameter with `jobIdSchema` and delegates to `deleteJob()` (which enforces authenticated user ownership and attempts Storage cleanup of an associated resume).
  - Returns `200` with `{ "data": { "deleted": true, "resumeCleanupFailed": boolean } }` when deleted.
  - Returns `400` (`VALIDATION_ERROR`) for an invalid UUID `id`.
  - Returns `401` (`UNAUTHENTICATED`) when authentication is missing or invalid.
  - Returns `404` (`NOT_FOUND`) when no matching job exists for the authenticated user.
  - Returns `500` (`INTERNAL_SERVER_ERROR`) on unexpected failures.
- Responses are marked `private, no-store` because they contain user-specific data.
- Other HTTP methods are not implemented in this route.




