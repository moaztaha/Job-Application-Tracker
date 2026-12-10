import { useQuery } from "@tanstack/react-query";

import { fetchJobById, fetchJobs } from "@/src/features/jobs/services/jobs.api";
import type { JobsQuery } from "@/src/features/jobs/types/job";



export function useJobs(query?: JobsQuery) {
  return useQuery({
    queryKey: ["jobs", query],
    queryFn: ({ signal }) => fetchJobs(query, { signal }),
  });
}


export function useJob(id: string) {
  return useQuery({
    queryKey: ["jobs", "detail", id],
    queryFn: ({ signal }) => fetchJobById(id, { signal }),
    enabled: Boolean(id),
  });
}