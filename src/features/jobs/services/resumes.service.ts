import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import { jobIdSchema } from "@/src/features/jobs/schemas/job.schema";
import { requireCurrentUser } from "@/src/lib/auth/require-current-user";

const RESUME_BUCKET = "job-resumes";

export type UploadResumeResult = {
  path: string;
  previousResumeCleanupFailed: boolean;
};

function assertResumePath(path: string, userId: string, jobId: string) {
  if (!path.startsWith(`${userId}/${jobId}/`)) {
    throw new Error("Resume path does not belong to this user and job.");
  }
}

function makeSafeFileName(fileName: string) {
  const safeName = fileName
    .normalize("NFKC")
    .replace(/[\\/]/g, "-")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^\.+/, "")
    .slice(-100);

  return safeName || "resume";
}

export async function uploadResume(
  jobId: string,
  file: File,
): Promise<UploadResumeResult> {
  const validatedJobId = jobIdSchema.parse(jobId);
  const supabase = await createClient();
  const user = await requireCurrentUser(supabase);

  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("id, resume_path")
    .eq("id", validatedJobId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (jobError) {
    throw jobError;
  }

  if (!job) {
    throw new Error("Job application not found.");
  }

  const path = `${user.id}/${validatedJobId}/${crypto.randomUUID()}-${makeSafeFileName(file.name)}`;
  const { error: uploadError } = await supabase.storage
    .from(RESUME_BUCKET)
    .upload(path, file, {
      upsert: false,
      contentType: file.type || undefined,
    });

  if (uploadError) {
    throw uploadError;
  }

  let updateRequest = supabase
    .from("jobs")
    .update({ resume_path: path })
    .eq("id", validatedJobId)
    .eq("user_id", user.id);

  updateRequest =
    job.resume_path === null
      ? updateRequest.is("resume_path", null)
      : updateRequest.eq("resume_path", job.resume_path);

  const { data: updated, error: updateError } = await updateRequest
    .select("id")
    .maybeSingle();

  if (updateError || !updated) {
    const saveError =
      updateError ?? new Error("The job changed during upload. Please retry.");
    const { error: cleanupError } = await supabase.storage
      .from(RESUME_BUCKET)
      .remove([path]);

    if (cleanupError) {
      throw new Error(
        `Could not attach the uploaded resume (${saveError.message}); cleanup also failed (${cleanupError.message}).`,
      );
    }

    throw saveError;
  }

  let previousResumeCleanupFailed = false;

  if (
    job.resume_path &&
    job.resume_path !== path &&
    job.resume_path.startsWith(`${user.id}/${validatedJobId}/`)
  ) {
    const { error: cleanupError } = await supabase.storage
      .from(RESUME_BUCKET)
      .remove([job.resume_path]);

    previousResumeCleanupFailed = Boolean(cleanupError);
  }

  return { path, previousResumeCleanupFailed };
}

export async function getResumeSignedUrl(
  jobId: string,
  download: boolean,
): Promise<string> {
  const validatedJobId = jobIdSchema.parse(jobId);
  const supabase = await createClient();
  const user = await requireCurrentUser(supabase);
  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("id, resume_path")
    .eq("id", validatedJobId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (jobError) throw jobError;
  if (!job?.resume_path) throw new Error("Resume not found.");
  assertResumePath(job.resume_path, user.id, validatedJobId);

  const { data, error } = await supabase.storage
    .from(RESUME_BUCKET)
    .createSignedUrl(job.resume_path, 60, { download });

  if (error) throw error;
  return data.signedUrl;
}

export async function deleteResume(
  jobId: string,
  path: string,
): Promise<boolean> {
  const validatedJobId = jobIdSchema.parse(jobId);
  const supabase = await createClient();
  const user = await requireCurrentUser(supabase);
  assertResumePath(path, user.id, validatedJobId);

  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("id, resume_path")
    .eq("id", validatedJobId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (jobError) {
    throw jobError;
  }

  if (!job) {
    throw new Error("Job application not found.");
  }

  if (job.resume_path !== path) {
    return false;
  }

  const { error: storageError } = await supabase.storage
    .from(RESUME_BUCKET)
    .remove([path]);

  if (storageError) {
    throw storageError;
  }

  const { data: updated, error: updateError } = await supabase
    .from("jobs")
    .update({ resume_path: null })
    .eq("id", validatedJobId)
    .eq("user_id", user.id)
    .eq("resume_path", path)
    .select("id")
    .maybeSingle();

  if (updateError) {
    throw new Error(
      `Resume file was removed, but the job record could not be updated: ${updateError.message}`,
    );
  }

  return Boolean(updated);
}

