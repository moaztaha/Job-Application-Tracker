import { Skeleton } from "@/src/components/ui/skeleton";

export function StatsChartSkeleton() {
  return (
    <section
      role="status"
      aria-label="Loading application status chart and legend"
      aria-busy="true"
      className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm sm:p-6"
    >
      <span className="sr-only">Loading application status chart...</span>
      <div className="mb-6 flex flex-col gap-2">
        <Skeleton className="h-6 w-48 rounded-md" />
        <Skeleton className="h-4 w-56 max-w-full rounded-sm" />
      </div>

      <div className="grid min-h-[280px] grid-cols-1 items-center gap-8 md:grid-cols-[minmax(220px,0.8fr)_minmax(260px,1fr)]">
        <div className="relative mx-auto h-[240px] w-full max-w-[320px]">
          <div className="absolute inset-0 m-auto h-52 w-52 rounded-full border-[22px] border-[#E2E8F0]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <Skeleton className="h-8 w-12 rounded-md" />
            <Skeleton className="h-4 w-12 rounded-sm" />
          </div>
        </div>

        <ul aria-hidden="true" className="flex w-full flex-col gap-2.5">
          {[0, 1, 2, 3].map((item) => (
            <li
              key={item}
              className="flex items-center justify-between gap-4 rounded-[10px] px-3 py-3"
            >
              <span className="flex items-center gap-2.5">
                <Skeleton className="h-2.5 w-2.5 rounded-full" />
                <Skeleton className="h-4 w-24 rounded-sm" />
              </span>
              <Skeleton className="h-4 w-8 rounded-sm" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

