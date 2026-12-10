"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AddJobDialog } from "@/src/features/jobs/components/add-job-dialog";
import { BoardFilters } from "./board-filters";
import { BoardHeader } from "./board-header";
import { BoardSkeleton } from "./board-skeleton";
import { KanbanBoard } from "./kanban-board";
import { useJobs } from "@/src/features/jobs/hooks/use-jobs";
import { ThemeToggle } from "@/src/components/ui/theme-toggle";

export function BoardView() {
  const { data: jobs, isLoading, isError, refetch } = useJobs();
  const [jobFeedback, setJobFeedback] = useState<string | null>(null);
  const isInitialLoading = isLoading && !jobs;

  if (isInitialLoading) {
    return <BoardSkeleton />;
  }

  return (
    <>
      <BoardHeader
        actionSlot={
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <AddJobDialog
              trigger={
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 self-start rounded-[10px] bg-[#4F46E5] px-4 py-2.5 text-[#FFFFFF] shadow-xs transition-colors duration-150 ease-out hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 sm:self-auto"
                >
                  <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
                  <span className="text-[14px] leading-[20px] font-semibold">
                    Add Job
                  </span>
                </button>
              }
              onCreated={(resumeError) => setJobFeedback(resumeError ?? null)}
            />
            <ThemeToggle />
          </div>
        }
      />

      {jobFeedback && (
        <p
          role="status"
          className="rounded-[10px] border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#334155]"
        >
          {jobFeedback}
        </p>
      )}

      <BoardFilters />

      {isError && !jobs ? (
        <section
          role="alert"
          className="rounded-[12px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 text-sm text-[#475569]"
        >
          <p>Failed to load applications.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 rounded-[8px] bg-[#4F46E5] px-3 py-2 font-semibold text-white hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </section>
      ) : (
        <KanbanBoard jobs={jobs ?? []} />
      )}
    </>
  );
}




