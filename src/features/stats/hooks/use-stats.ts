"use client";

import { useJobs } from "@/src/features/jobs/hooks/use-jobs";
import { getJobStats } from "@/src/features/stats/utils/stats";

export function useStats() {
  const jobsQuery = useJobs();
  const stats = getJobStats(jobsQuery.data ?? []);

  return {
    ...jobsQuery,
    stats,
  };
}
