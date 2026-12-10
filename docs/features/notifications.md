# Notifications

## Implementation

- Sonner (`sonner@2.0.8`) was already installed. `src/components/ui/sonner.tsx` wraps the Sonner component and reads the app's saved Light/Dark theme.
- The root App Router layout mounts exactly one toaster, so notifications survive navigation across marketing, auth, and dashboard routes.
- Auth success/failure and Job add/update/delete success/failure show concise messages. Error messages are mapped to user-safe text; raw Supabase/API error details are not sent to toast content.
- Kanban drag-and-drop status changes show no success toast. Failed changes show one deduplicated error toast while the existing optimistic mutation rollback restores the previous status.
- Query lifecycle events, filter changes, and navigation do not trigger notifications.

## Verification

- `pnpm lint` passes without errors or warnings.
- `pnpm exec tsc --noEmit` reports no notification/auth/jobs feature errors; it remains blocked by pre-existing generated `.next/types/validator.ts` references to missing `src/app/page.tsx` and an invalid generated route parameter match.
- Browser verification with live authentication and job data has not been run.

