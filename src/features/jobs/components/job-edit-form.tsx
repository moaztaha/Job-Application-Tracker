"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
import { toast } from "sonner";
import { getJobOperationErrorMessage } from "@/src/lib/utils/notification-messages";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import type { Job } from "@/src/features/jobs/types/job";
import { ResumeFilePicker } from "@/src/features/jobs/components/resume-file-picker";
import { JobFormFields } from "@/src/features/jobs/components/job-form-fields";
import { useUpdateJob } from "@/src/features/jobs/hooks/use-job-mutations";
import { jobCreateSchema, type JobCreateValues } from "@/src/features/jobs/schemas/job.schema";
import { uploadJobResume } from "@/src/features/jobs/services/jobs.api";
import { resumeFileName } from "@/src/features/jobs/utils/resume-file";

export function JobEditForm({
  job,
  onCancel,
  onSaved,
}: {
  job: Job;
  onCancel: () => void;
  onSaved: (resumeWarning?: string) => void;
}) {
  const queryClient = useQueryClient();
  const updateJob = useUpdateJob();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobCreateValues>({
    resolver: zodResolver(jobCreateSchema),
    defaultValues: {
      job_title: job.job_title,
      company: job.company,
      applied_date: job.applied_date,
      job_url: job.job_url ?? "",
      location: job.location ?? "",
      employment_type: job.employment_type,
      description: job.description ?? "",
      status: job.status,
    },
  });

  async function onSubmit(values: JobCreateValues) {
    try {
      await updateJob.mutateAsync({ id: job.id, input: values });
    } catch (error) {
      toast.error(getJobOperationErrorMessage(error, "update"), { id: `job-update-error-${job.id}` });
      return;
    }
    let resumeWarning: string | undefined;

    if (resumeFile) {
      setUploadingResume(true);
      try {
        const result = await uploadJobResume(job.id, resumeFile);
        if (result.previousResumeCleanupFailed) {
          resumeWarning = "Changes were saved, but the previous resume could not be removed from storage.";
        }
      } catch {
        resumeWarning = "Changes were saved, but the replacement resume could not be uploaded. The existing resume was kept.";
      } finally {
        setUploadingResume(false);
      }
    }

    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["jobs"] }),
      queryClient.invalidateQueries({ queryKey: ["jobs", "detail", job.id] }),
    ]);
    toast.success("Job updated successfully.");
    onSaved(resumeWarning);
  }

  const isSaving = isSubmitting || updateJob.isPending || uploadingResume;

  return (
    <section className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
      <header className="mb-5 border-b border-[#E2E8F0] pb-4">
        <h1 className="font-[var(--font-red-hat-text),sans-serif] text-[22px] font-semibold leading-7 tracking-[-0.25px] text-[#111827]">Edit Job</h1>
        <p className="mt-1 text-sm leading-5 text-[#64748B]">Update the application details and save your changes.</p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">

        <JobFormFields register={register} errors={errors} includeStatus />
        <ResumeFilePicker
          file={resumeFile}
          existingFileName={job.resume_path ? resumeFileName(job.resume_path) : null}
          error={resumeError}
          onFileChange={setResumeFile}
          onErrorChange={setResumeError}
        />
        <footer className="mt-2 flex flex-col-reverse gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:justify-end">
          <button type="button" onClick={onCancel} disabled={isSaving} className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#F8F9FF] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Cancel
          </button>
          <button type="submit" disabled={isSaving || Boolean(resumeError)} className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2">
            {isSaving ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
            {uploadingResume ? "Uploading resume..." : isSaving ? "Saving changes..." : "Save Changes"}
          </button>
        </footer>
      </form>
    </section>
  );
}



