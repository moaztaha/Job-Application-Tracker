import type { Job, JobsQuery } from "@/src/features/jobs/types/job";
import { apiClient } from "@/src/lib/axios";
import type { JobCreateValues } from "@/src/features/jobs/schemas/job.schema";
import type { AxiosRequestConfig } from "axios";
import type { JobUpdateValues } from "@/src/features/jobs/schemas/job.schema";
import type { DeleteJobResult } from "@/src/features/jobs/types/job";
export type JobsApiErrorDetail = {
  path: Array<string | number>;
  message: string;
};

export type JobsApiErrorPayload = {
  code: string;
  message: string;
  details?: JobsApiErrorDetail[];
};

type ApiSuccessResponse<T> = {
  data: T;
};

export type FetchJobsOptions = {
  signal?: AbortSignal;
};

/**
 * Typed error raised when a Jobs API request fails or returns an error payload.
 */
export class JobsApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: JobsApiErrorDetail[];

  constructor(params: {
    status: number;
    code: string;
    message: string;
    details?: JobsApiErrorDetail[];
  }) {
    super(params.message);
    this.name = "JobsApiError";
    this.status = params.status;
    this.code = params.code;
    this.details = params.details;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function extractErrorPayload(
  body: unknown,
): Partial<JobsApiErrorPayload> | null {
  if (!isRecord(body) || !isRecord(body.error)) {
    return null;
  }

  const { code, message, details } = body.error;

  return {
    code: typeof code === "string" ? code : undefined,
    message: typeof message === "string" ? message : undefined,
    details: Array.isArray(details)
      ? (details as JobsApiErrorDetail[])
      : undefined,
  };
}

async function requestJson<T>(
  input: string,
  config: AxiosRequestConfig = {},
): Promise<T> {
  const response = await apiClient.request<unknown>({
    ...config,
    url: input,
    validateStatus: () => true,
  });

  const body: unknown = response.data;

  if (response.status < 200 || response.status >= 300) {
    const errorPayload = extractErrorPayload(body);

    throw new JobsApiError({
      status: response.status,
      code: errorPayload?.code ?? "HTTP_ERROR",
      message:
        errorPayload?.message ??
        `Request failed with status ${response.status}.`,
      details: errorPayload?.details,
    });
  }

  if (!isRecord(body) || !("data" in body)) {
    throw new JobsApiError({
      status: response.status,
      code: "INVALID_RESPONSE",
      message: "Server returned an unexpected response format.",
    });
  }

  return (body as ApiSuccessResponse<T>).data;
}

function buildJobsQueryString(query?: JobsQuery): string {
  if (!query) {
    return "";
  }

  const searchParams = new URLSearchParams();

  if (query.status !== undefined) {
    searchParams.set("status", query.status);
  }

  if (query.orderBy !== undefined) {
    searchParams.set("orderBy", query.orderBy);
  }

  if (query.ascending !== undefined) {
    searchParams.set("ascending", String(query.ascending));
  }

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}


// GET ALL
export async function fetchJobs(
  query?: JobsQuery,
  options?: FetchJobsOptions,
): Promise<Job[]> {
  const queryString = buildJobsQueryString(query);

  return requestJson<Job[]>(`/jobs${queryString}`, {
    method: "GET",
    signal: options?.signal,
  });
}

// GET BY ID
export async function fetchJobById(
  id: string,
  options?: FetchJobsOptions,
): Promise<Job> {
  return requestJson<Job>(`/jobs/${encodeURIComponent(id)}`, {
    method: "GET",
    signal: options?.signal,
  });
}

// CREATE
export async function createJob(
  input: JobCreateValues,
  options?: FetchJobsOptions,
): Promise<Job> {
  return requestJson<Job>("/jobs", {
    method: "POST",
    data: input,
    signal: options?.signal,
  });
}

export type UploadJobResumeResult = {
  path: string;
  previousResumeCleanupFailed: boolean;
};

export async function uploadJobResume(
  id: string,
  file: File,
): Promise<UploadJobResumeResult> {
  const formData = new FormData();
  formData.set("file", file);

  return requestJson<UploadJobResumeResult>(
    `/jobs/${encodeURIComponent(id)}/resume`,
    { method: "POST", data: formData },
  );
}

export async function getJobResumeUrl(
  id: string,
  download = false,
): Promise<string> {
  const query = new URLSearchParams({ download: String(download) });
  const result = await requestJson<{ url: string }>(
    `/jobs/${encodeURIComponent(id)}/resume?${query.toString()}`,
  );
  return result.url;
}

// UPDATE BY ID
export async function updateJob(
  id: string,
  input: JobUpdateValues,
  options?: FetchJobsOptions,
): Promise<Job> {
  return requestJson<Job>(`/jobs/${encodeURIComponent(id)}`, {
    method: "PATCH",
    data: input,
    signal: options?.signal,
  });
}

// DELETE BY ID
export async function deleteJob(
  id: string,
  options?: FetchJobsOptions,
): Promise<DeleteJobResult> {
  return requestJson<DeleteJobResult>(
    `/jobs/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      signal: options?.signal,
    },
  );
}
