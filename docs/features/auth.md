# Authentication Feature

## Scope and decisions

Authentication supports email and password Sign Up and Login through the existing Supabase Auth project. OAuth and password recovery are not part of the current feature.

## Implementation

- `/signup` and `/login` reuse the existing App Router pages and auth view components.
- React Hook Form manages form state; Zod schemas validate names, email addresses, and passwords.
- `src/features/auth/services/auth.service.ts` calls `signUp` and `signInWithPassword` through the existing typed browser client. Sign Up stores the submitted name as Supabase user metadata (`full_name`).
- If Supabase requires email confirmation, Sign Up displays a confirmation message when no session is returned. When a session is returned, both flows navigate to `/board`.
- `src/proxy.ts` and `src/lib/supabase/proxy.ts` refresh and persist Supabase auth cookies using `getClaims()` on requests. The existing server helper reads the same cookie session for server-side access.
- Authentication success and failure use the shared Sonner toaster with user-safe messages. Sign Up reports success whether the new account signs in immediately or requires email confirmation. A shared logout hook signs out through Supabase, clears the TanStack Query cache after success, redirects to the Landing Page, and reports its result through a toast.
- The dashboard server layout continues to enforce authentication and redirects unauthenticated users to /login. The marketing navbar listens for the current Supabase session and swaps Sign In/Get Started for Logout when authenticated.

## Setup and verification

The existing `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` environment variables are required. Configure email confirmation and the Supabase Auth site URL/redirect allowlist in the Supabase dashboard to match the deployed app. No new environment variables are introduced.

Implementation status: Sign Up, Login, and Logout use Supabase Auth. Targeted ESLint passed with no errors or warnings. The full TypeScript check remains blocked by generated Next.js validator references to the missing root src/app/page.tsx; no auth-feature type errors were reported. Live authenticated browser verification remains unrun.

