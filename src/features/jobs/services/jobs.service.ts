import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import type {
  DeleteJobResult,
  Job,
  JobsQuery,
} from "@/src/features/jobs/types/job";
import {
  jobCreateSchema,
  jobIdSchema,
  jobUpdateSchema,
  type JobCreateValues,
  type JobUpdateValues,
} from "@/src/features/jobs/schemas/job.schema";
import { requireCurrentUser } from "@/src/lib/auth/require-current-user";

export type { DeleteJobResult, JobsQuery };

const RESUME_BUCKET = "job-resumes";

function resumeBelongsToJob(path: string, userId: string, jobId: string) {
  return path.startsWith(`${userId}/${jobId}/`);
}

export async function getJobs(query: JobsQuery = {}): Promise<Job[]> {
  const supabase = await createClient();
  const user = await requireCurrentUser(supabase);

  let request = supabase
    .from("jobs")
    .select("*")
    .eq("user_id", user.id)
    .order(query.orderBy ?? "applied_date", {
      ascending: query.ascending ?? false,
    });

  if (query.status) {
    request = request.eq("status", query.status);
  }

  const { data, error } = await request;

  if (error) {
    throw error;
  }

  return data;
}

export async function getJobById(id: string): Promise<Job | null> {
  const jobId = jobIdSchema.parse(id);
  const supabase = await createClient();
  const user = await requireCurrentUser(supabase);
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", jobId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function createJob(input: JobCreateValues): Promise<Job> {
  const values = jobCreateSchema.parse(input);
  const supabase = await createClient();
  const user = await requireCurrentUser(supabase);
  const { data, error } = await supabase
    .from("jobs")
    .insert({ ...values, user_id: user.id })
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function updateJob(
  id: string,
  input: JobUpdateValues,
): Promise<Job | null> {
  const jobId = jobIdSchema.parse(id);
  const values = jobUpdateSchema.parse(input);
  const supabase = await createClient();
  const user = await requireCurrentUser(supabase);
  const { data, error } = await supabase
    .from("jobs")
    .update(values)
    .eq("id", jobId)
    .eq("user_id", user.id)
    .select("*")
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function deleteJob(id: string): Promise<DeleteJobResult> {
  const jobId = jobIdSchema.parse(id);
  const supabase = await createClient();
  const user = await requireCurrentUser(supabase);

  const { data: deleted, error } = await supabase
    .from("jobs")
    .delete()
    .eq("id", jobId)
    .eq("user_id", user.id)
    .select("id, resume_path")
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!deleted) {
    return { deleted: false, resumeCleanupFailed: false };
  }

  if (
    !deleted.resume_path ||
    !resumeBelongsToJob(deleted.resume_path, user.id, jobId)
  ) {
    return { deleted: true, resumeCleanupFailed: false };
  }

  const { error: storageError } = await supabase.storage
    .from(RESUME_BUCKET)
    .remove([deleted.resume_path]);

  return {
    deleted: true,
    resumeCleanupFailed: Boolean(storageError),
  };
}

