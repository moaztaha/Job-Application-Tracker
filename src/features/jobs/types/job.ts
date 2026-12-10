import type { JobRow } from "@/src/types/database";

export type { EmploymentType, JobRow, JobStatus } from "@/src/types/database";

export type Job = JobRow;

export type JobsQuery = {
  status?: Job["status"];
  orderBy?: "applied_date" | "created_at" | "updated_at";
  ascending?: boolean;
};

export type DeleteJobResult = {
  deleted: boolean;
  resumeCleanupFailed: boolean;
};
