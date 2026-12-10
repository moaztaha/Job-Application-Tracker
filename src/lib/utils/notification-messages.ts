import { JobsApiError } from "@/src/features/jobs/services/jobs.api";

type JobOperation = "add" | "update" | "delete" | "status";

const JOB_FAILURE_MESSAGES: Record<JobOperation, string> = {
  add: "Unable to add this job right now. Please try again.",
  update: "Unable to save this job right now. Please try again.",
  delete: "Unable to delete this job right now. Please try again.",
  status: "Unable to update this job's status. Please try again.",
};

export function getJobOperationErrorMessage(
  error: unknown,
  operation: JobOperation,
) {
  if (!(error instanceof JobsApiError)) {
    return JOB_FAILURE_MESSAGES[operation];
  }

  if (error.code === "UNAUTHENTICATED") {
    return "Your session has expired. Please sign in again.";
  }
  if (error.code === "NOT_FOUND") {
    return "This job is no longer available.";
  }
  if (error.code === "VALIDATION_ERROR") {
    return "Please check the job details and try again.";
  }

  return JOB_FAILURE_MESSAGES[operation];
}
