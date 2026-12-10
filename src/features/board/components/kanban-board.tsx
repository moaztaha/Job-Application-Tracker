"use client";

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";

import { KanbanColumn } from "./kanban-column";
import { BOARD_STATUSES } from "./status-styles";
import type { Job, JobStatus } from "../../jobs/types/job";
import { JobCard } from "./job-card";
import { useUpdateJob } from "../../jobs/hooks/use-job-mutations";
import { toast } from "sonner";
import { getJobOperationErrorMessage } from "@/src/lib/utils/notification-messages";

export type KanbanBoardProps = {
  jobs: Job[];
};

export function KanbanBoard({ jobs }: KanbanBoardProps) {
  const {
    mutate: updateJob,
    isPending: isUpdating,
    variables: updatingVariables,
  } = useUpdateJob();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    const jobId = String(active.id);
    const newStatus = String(over.id) as JobStatus;

    const job = jobs.find((item) => item.id === jobId);

    if (!job || job.status === newStatus) return;

    updateJob({
      id: jobId,
      input: { status: newStatus },
    }, {
      onError: (error) => toast.error(getJobOperationErrorMessage(error, "status"), {
        id: `job-status-error-${jobId}`,
      }),
    });
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <section
        aria-label="Job applications Kanban board"
        className="overflow-x-auto pb-4"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4 min-w-[280px] xl:min-w-[920px] items-start">
          {BOARD_STATUSES.map((status) => {
            const columnJobs = jobs.filter((job) => job.status === status);

            return (
              <KanbanColumn
                key={status}
                status={status}
                count={columnJobs.length}
              >
                {columnJobs.length > 0
                  ? columnJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        id={job.id}
                        title={job.job_title}
                        company={job.company}
                        location={job.location ?? "Location not specified"}
                        employmentType={job.employment_type ?? undefined}
                        dateLabel={job.applied_date}
                        status={job.status}
                        isUpdating={isUpdating && updatingVariables?.id === job.id}
                      />
                    ))
                  : null}
              </KanbanColumn>
            );
          })}
        </div>
      </section>
    </DndContext>
  );
}






