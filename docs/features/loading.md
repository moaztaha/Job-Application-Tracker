# Loading Experience

## Requirements and implementation

- The dashboard shell stays mounted across dashboard navigation. Route content uses feature-level loading states instead of replacing the shared sidebar and header.
- Query-backed feature views show skeletons only during an initial load with no cached data. Cached data stays visible during background refetches. The shared QueryClient uses a 60-second `staleTime`, one retry, and no refetch-on-window-focus.
- `src/features/board/components/board-skeleton.tsx` mirrors the board header, filters, four status columns, and job cards. `BoardView` only renders it when the jobs query has no initial data.
- `src/features/stats/components/stats-chart-skeleton.tsx` mirrors the agreed single status donut and four-item legend. The four summary cards retain their layout and use value placeholders during initial loading.
- `src/features/jobs/components/job-details-skeleton.tsx` mirrors the job header/actions, metadata, description, and resume panel. It appears only while the initial details request has no cached job.
- `src/components/ui/skeleton.tsx` provides the shared animated placeholder surface. Existing theme rules adapt its neutral colors and card surfaces for dark mode; skeleton motion respects reduced-motion preferences.
- Create, update, delete, login, signup, resume actions, and logout keep their buttons in place, disable repeat actions, and show inline pending feedback.

## Verification

- `pnpm lint` passes without errors or warnings.
- `pnpm exec tsc --noEmit` reaches no feature errors but is blocked by stale generated `.next/types/validator.ts` references to missing `src/app/page.tsx` and an invalid generated route parameter match.
- Browser verification against live application data has not been run.

