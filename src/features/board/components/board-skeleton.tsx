import { Skeleton } from "@/src/components/ui/skeleton";
import { BOARD_STATUSES, BOARD_STATUS_STYLES } from "./status-styles";

export function BoardSkeleton() {
  return (
    <section
      role="status"
      aria-label="Loading job applications"
      aria-busy="true"
      className="flex flex-col gap-6"
    >
      <span className="sr-only">Loading job applications...</span>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-56 rounded-md" />
          <Skeleton className="h-5 w-72 max-w-full rounded-md" />
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Skeleton className="h-10 w-32 rounded-[10px]" />
          <Skeleton className="h-10 w-10 rounded-[10px]" />
        </div>
      </header>

      <div className="flex flex-col gap-3 rounded-[12px] border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <Skeleton className="h-10 w-full max-w-md rounded-[10px]" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Skeleton className="h-10 w-full min-w-32 rounded-[10px]" />
          <Skeleton className="h-10 w-full min-w-32 rounded-[10px]" />
          <Skeleton className="h-10 w-full min-w-32 rounded-[10px]" />
        </div>
      </div>

      <div className="overflow-x-auto pb-4">
        <div className="grid min-w-[280px] grid-cols-1 items-start gap-5 md:grid-cols-2 xl:min-w-[920px] xl:grid-cols-4">
          {BOARD_STATUSES.map((status) => {
            const style = BOARD_STATUS_STYLES[status];

            return (
              <section
                key={status}
                aria-hidden="true"
                className="flex flex-col gap-3 rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-3.5"
              >
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={"h-2.5 w-2.5 rounded-full " + style.dotClassName}
                    />
                    <Skeleton className="h-5 w-20 rounded-md" />
                  </div>
                  <Skeleton
                    className={
                      "h-6 w-8 rounded-full"
                    }
                  />
                </div>
                <div className="flex flex-col gap-3">
                  {[0, 1].map((card) => (
                    <article
                      key={card}
                      className="min-h-[146px] rounded-[12px] border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-xs"
                    >
                      <div className="mb-3 flex items-start gap-2.5">
                        <Skeleton className="h-9 w-9 shrink-0 rounded-[10px]" />
                        <div className="flex flex-1 flex-col gap-2 pt-1">
                          <Skeleton className="h-4 w-4/5 rounded-sm" />
                          <Skeleton className="h-3 w-3/5 rounded-sm" />
                        </div>
                      </div>
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <Skeleton className="h-3 w-2/5 rounded-sm" />
                        <Skeleton className="h-3 w-16 rounded-sm" />
                      </div>
                      <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2.5">
                        <Skeleton className="h-5 w-20 rounded-full" />
                        <Skeleton className="h-3 w-5 rounded-sm" />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
