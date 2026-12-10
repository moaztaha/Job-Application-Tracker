import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createJob,
  updateJob,
  deleteJob,
} from "@/src/features/jobs/services/jobs.api";
import type {
  JobCreateValues,
  JobUpdateValues,
} from "@/src/features/jobs/schemas/job.schema";
import type { JobRow } from "../types/job";

export function useCreateJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: JobCreateValues) => createJob(input),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export function useUpdateJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: JobUpdateValues }) =>
      updateJob(id, input),

    onMutate: async ({ id, input }) => {
      await queryClient.cancelQueries({
        queryKey: ["jobs"],
      });

      const previousJobs = queryClient.getQueryData<JobRow[]>([
        "jobs",
        undefined,
      ]);

      queryClient.setQueryData<JobRow[]>(["jobs", undefined], (oldJobs) =>
        oldJobs?.map((job) =>
          job.id === id && input.status
            ? { ...job, status: input.status }
            : job,
        ),
      );

      return { previousJobs };
    },

    onError: (_error, _variables, context) => {
      if (context?.previousJobs) {
        queryClient.setQueryData(["jobs", undefined], context.previousJobs);
      }
    },

    onSettled: async (_data, _error, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["jobs"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["jobs", "detail", variables.id],
        }),
      ]);
    },
  });
}

export function useDeleteJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteJob(id),

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["jobs"] });

      const previousJobs = queryClient.getQueryData<JobRow[]>([
        "jobs",
        undefined,
      ]);
      queryClient.setQueryData<JobRow[]>(["jobs", undefined], (jobs) =>
        jobs?.filter((job) => job.id !== id),
      );

      return { previousJobs };
    },

    onError: (_error, _id, context) => {
      if (context?.previousJobs) {
        queryClient.setQueryData(["jobs", undefined], context.previousJobs);
      }
    },

    onSettled: async (_data, _error, id) => {
      queryClient.removeQueries({
        queryKey: ["jobs", "detail", id],
        exact: true,
      });
      await queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}
