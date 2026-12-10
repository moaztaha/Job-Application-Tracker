import { Skeleton } from "@/src/components/ui/skeleton";

function InfoCardSkeleton() {
  return (
    <div className="min-w-0 rounded-[12px] border border-[#E2E8F0] bg-[#F8F9FF] p-4">
      <div className="mb-2 flex items-center gap-2">
        <Skeleton className="h-[18px] w-[18px] rounded-sm" />
        <Skeleton className="h-3 w-28 rounded-sm" />
      </div>
      <Skeleton className="h-5 w-3/4 rounded-sm" />
    </div>
  );
}

export function JobDetailsSkeleton() {
  return (
    <section
      role="status"
      aria-label="Loading job details"
      aria-busy="true"
      className="mx-auto flex w-full max-w-5xl flex-col gap-6"
    >
      <span className="sr-only">Loading job details...</span>

      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-5 w-28 rounded-sm" />
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-24 rounded-[8px]" />
          <Skeleton className="h-9 w-24 rounded-[8px]" />
        </div>
      </div>

      <section className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <Skeleton className="h-14 w-14 shrink-0 rounded-[12px]" />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <Skeleton className="h-8 w-64 max-w-full rounded-md" />
              <Skeleton className="h-5 w-40 rounded-sm" />
            </div>
          </div>
          <Skeleton className="h-8 w-24 self-start rounded-full sm:self-auto" />
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <section className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm sm:p-6">
            <Skeleton className="mb-4 h-6 w-36 rounded-md" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3].map((item) => (
                <InfoCardSkeleton key={item} />
              ))}
            </div>
          </section>

          <section className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm sm:p-6">
            <Skeleton className="mb-4 h-6 w-40 rounded-md" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-full rounded-sm" />
              <Skeleton className="h-4 w-full rounded-sm" />
              <Skeleton className="h-4 w-4/5 rounded-sm" />
              <Skeleton className="h-4 w-2/3 rounded-sm" />
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <section className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm sm:p-6">
            <Skeleton className="mb-4 h-6 w-40 rounded-md" />
            <div className="flex items-center gap-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8F9FF] p-3.5">
              <Skeleton className="h-10 w-10 shrink-0 rounded-[8px]" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-full rounded-sm" />
                <Skeleton className="h-3 w-24 rounded-sm" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Skeleton className="h-9 flex-1 rounded-[8px]" />
              <Skeleton className="h-9 flex-1 rounded-[8px]" />
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}
