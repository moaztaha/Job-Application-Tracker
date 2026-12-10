# Job Application Tracker — Project Instructions

Read this file before starting any project task. For feature work, also read the relevant file in `docs/features/` before making changes. Keep these documents as the source of truth: update them when an approved project decision or verified implementation status changes.

## Project Overview

A Job Application Tracker SaaS that helps users manage job applications and track their progress through a Kanban board.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript (strict mode)
- Supabase PostgreSQL, Auth, and Storage
- Supabase SSR
- TanStack Query
- React Hook Form and Zod
- dnd-kit
- Recharts
- pnpm

Installed dependencies and configuration were inspected in `package.json`, `pnpm-lock.yaml`, and `next.config.ts`. The project currently uses Next.js 16.4.6, React 19.3.0, Supabase JS 2.120.0, Supabase SSR 0.12.7, TanStack Query 5.108.4, React Hook Form 7.92.0, Zod 4.6.7, Radix Dialog 1.3.2, dnd-kit 6/10/3, Recharts 3.11.3, and pnpm lockfile v9.

## Repository Structure and Conventions

- `src/app/`: App Router route segments and layouts. Route groups currently include `(auth)`, `(dashboard)`, and `(marketing)`.
- `src/features/`: feature-oriented code areas: `auth`, `jobs`, and `stats`, each with component, hook, schema, service, or type subdirectories as applicable. Auth includes email/password Sign Up and Login UI. Jobs includes types, Zod schemas, CRUD and Resume Storage services, and board, add, and details/edit UI. Stats remains scaffolding.
- `src/components/`: shared layout, shared, and UI component areas. `src/components/ui/dialog.tsx` contains reusable accessible Dialog primitives; feature-specific layouts and content stay in their feature folders.
- `src/lib/`: shared libraries and utilities. Existing areas include `supabase`, `query`, and `utils`.
- `src/types/`: shared TypeScript types.
- `supabase/`: present, with no tracked files found during inspection.
- `public/`: static assets.
- `docs/features/`: feature requirements and verified implementation notes.

Use the existing route groups and feature folders. TypeScript strict mode is enabled. ESLint uses the Next.js Core Web Vitals and TypeScript configurations. Package scripts are `pnpm dev`, `pnpm build`, `pnpm start`, and `pnpm lint`. The README is still the create-next-app starter README. A root `.env.local` exists; never print or document its values.

## Existing Supabase Setup

All four requested paths exist and were inspected:

- `src/lib/supabase/client.ts`: exports `createClient()`, using `createBrowserClient` from `@supabase/ssr` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- `src/lib/supabase/server.ts`: exports an async `createClient()`, uses Next.js `cookies()` and `createServerClient`, and handles cookie reads/writes. Server Component cookie write errors are caught because the Proxy handles refreshes.
- `src/lib/supabase/proxy.ts`: exports `updateSession(request)`, creates a Supabase server client with request/response cookie handling, and calls `supabase.auth.getClaims()`.
- `src/proxy.ts`: exports the Next.js `proxy(request)` entry point and a matcher that excludes framework assets and common image files.

The Supabase browser and server helpers use the publishable key. Do not add a service-role key to client code or expose it in documentation. The Supabase clients are typed with the database types. Jobs data access uses the cookie-aware server client; the live schema, RLS, policies, indexes, and private resume bucket are documented in docs/features/jobs.md. Supabase MCP is the verified path for remote database inspection and approved schema work.

## Architecture Guidelines

- Use a feature-based architecture.
- Keep business logic separate from UI components.
- Keep Supabase data access organized and reusable within the existing project structure.
- Use TanStack Query for server state.
- Use React Hook Form and Zod for forms and validation.
- Use TypeScript types consistently and retain strict type checking.
- Follow existing project conventions; avoid unnecessary abstractions.
- Use Supabase REST/Data API directly where appropriate. Do not add Next.js API routes without a concrete need.
- Inspect current database objects and state before proposing or applying schema changes.

## Development Workflow

For every feature:

1. Inspect the current implementation, relevant project instructions, and requirements.
2. When backend/database work applies, inspect the live Supabase state first and implement backend changes before frontend work, using Supabase MCP where available.
3. During backend-only implementation, do not modify frontend files.
4. Document the database schema, constraints, indexes, RLS policies, Storage configuration, and API/data-access approach.
5. Review and explain the backend implementation before starting frontend work.
6. Inspect the existing folder structure and implement the feature UI in the established architecture.
7. Integrate the frontend with the backend.
8. Verify the complete feature before moving to the next one; report what was verified and any remaining limitations.

## Strict Rules

- Never recreate database objects without inspecting them first.
- Never delete or overwrite existing data without explicit approval.
- Never expose Supabase secret or service-role keys.
- Enable RLS and enforce ownership policies for all user-owned data.
- Do not implement unrelated features.
- Do not change frontend code during backend-only tasks.
- Do not install dependencies without explaining why first.
- Do not claim completion without verification.
- Keep documentation aligned with approved decisions and verified implementation state.
- For this Next.js version, read the relevant guide under `node_modules/next/dist/docs/` before writing Next.js code. Follow the version-specific APIs and deprecation notices.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

