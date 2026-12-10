import type { Job, JobStatus } from "@/src/features/jobs/types/job";

export const STATUSES: readonly JobStatus[] = [
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

export const STATUS_COLORS: Record<JobStatus, string> = {
  Applied: "#4F46E5",
  Interview: "#F59E0B",
  Offer: "#22C55E",
  Rejected: "#EF4444",
};

export type JobStats = {
  total: number;
  byStatus: Array<{ status: JobStatus; count: number; color: string }>;
};

export function getJobStats(jobs: readonly Job[]): JobStats {
  const counts = new Map<JobStatus, number>(
    STATUSES.map((status) => [status, 0]),
  );

  for (const job of jobs) {
    counts.set(job.status, (counts.get(job.status) ?? 0) + 1);
  }

  return {
    total: jobs.length,
    byStatus: STATUSES.map((status) => ({
      status,
      count: counts.get(status) ?? 0,
      color: STATUS_COLORS[status],
    })),
  };
}
