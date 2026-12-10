
# Stats Feature

## Requirements

- Show Total Applications, Interviews, Offers, and Rejected Applications.
- Show Applications by Status as the only chart, using a responsive Recharts donut with the total in its center and counts for Applied, Interview, Offer, and Rejected.
- Remove Applications Over Time from the Stats page.
- Support loading, error, and empty states, and both dashboard themes.

## Implementation

- `src/features/stats/hooks/use-stats.ts` reuses the existing `useJobs()` query and exposes dynamically aggregated job statistics.
- `src/features/stats/utils/stats.ts` counts all four statuses and defines their established board colors.
- `src/features/stats/components/stats-view.tsx` renders the four summary cards, the full-width status breakdown, the chart, and loading/error/empty states. `StatsChartSkeleton` mirrors the donut and four-row legend while the first request has no data. Summary-card values use inline skeletons during that initial load.
- The chart reads the authenticated user's jobs through the existing Jobs API and query cache. It adds no database objects or data access path.

## Verification

Targeted ESLint completed with no errors or warnings after cleanup. The full TypeScript check remains blocked by stale generated .next/types/validator.ts references to the missing root src/app/page.tsx and an invalid generated route parameter match; no Stats feature errors were reported. Authenticated browser verification against a live user session has not been run.


