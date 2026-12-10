"use client";

import { useState, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, X } from "lucide-react";
import { toast } from "sonner";
import { getJobOperationErrorMessage } from "@/src/lib/utils/notification-messages";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { JobFormFields } from "@/src/features/jobs/components/job-form-fields";
import { ResumeFilePicker } from "@/src/features/jobs/components/resume-file-picker";
import { useCreateJob } from "@/src/features/jobs/hooks/use-job-mutations";
import {
  jobCreateSchema,
  type JobCreateValues,
} from "@/src/features/jobs/schemas/job.schema";
import { uploadJobResume } from "@/src/features/jobs/services/jobs.api";

function localToday() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

export function AddJobDialog({
  trigger,
  onCreated,
}: {
  trigger: ReactNode;
  onCreated: (resumeError?: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const createJob = useCreateJob();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<JobCreateValues>({
    resolver: zodResolver(jobCreateSchema),
    defaultValues: {
      job_title: "",
      company: "",
      applied_date: "",
      employment_type: null,
      location: "",
      job_url: "",
      description: "",
    },
  });

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      reset({
        job_title: "",
        company: "",
        applied_date: localToday(),
        employment_type: null,
        location: "",
        job_url: "",
        description: "",
      });
      setResumeFile(null);
      setResumeError(null);
    }
  }

  async function onSubmit(values: JobCreateValues) {
    setResumeError(null);
    const job = await createJob.mutateAsync(values).catch((error: unknown) => {
      toast.error(getJobOperationErrorMessage(error, "add"), { id: "job-add-error" });
      return null;
    });
    if (!job) return;
    toast.success("Job added successfully.");
    let uploadError: string | undefined;

    if (resumeFile) {
      setUploadingResume(true);
      try {
        const result = await uploadJobResume(job.id, resumeFile);
        if (result.previousResumeCleanupFailed) {
          uploadError =
            "The job was added, but the previous resume could not be cleaned up.";
        }
      } catch {
        uploadError =
          "The application was saved, but its resume could not be uploaded.";
      } finally {
        setUploadingResume(false);
      }
    }

    handleOpenChange(false);
    onCreated(uploadError);
  }

  const isSaving = isSubmitting || createJob.isPending || uploadingResume;

  useEffect(() => {
    reset({
      job_title: "",
      company: "",
      applied_date: localToday(),
      employment_type: null,
      location: "",
      job_url: "",
      description: "",
    });
  }, [reset]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="flex max-h-[100dvh] w-full flex-col overflow-y-auto border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:w-[36rem] sm:max-w-[calc(100vw-3rem)] sm:rounded-[16px] sm:p-8">
        <header className="mb-6 flex shrink-0 items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <DialogTitle className="font-[var(--font-red-hat-text),sans-serif] text-[22px] font-semibold leading-7 tracking-[-0.25px] text-[#111827]">
              Add Job
            </DialogTitle>
            <DialogDescription className="mt-1 text-[13px] leading-[18px] text-[#64748B]">
              New applications are automatically added to Applied.
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close dialog"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#E2E8F0] text-[#64748B] transition-colors hover:bg-[#F8F9FF] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </DialogClose>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex min-h-0 flex-col gap-4"
        >
          <JobFormFields register={register} errors={errors} />
          <ResumeFilePicker
            file={resumeFile}
            error={resumeError}
            onFileChange={setResumeFile}
            onErrorChange={setResumeError}
          />
          <footer className="mt-2 flex shrink-0 items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4">
            <DialogClose asChild>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#F8F9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                Cancel
              </button>
            </DialogClose>
            <button
              type="submit"
              disabled={isSaving || Boolean(resumeError)}
              className="inline-flex min-w-[124px] items-center justify-center gap-2 rounded-[8px] bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
            >
              {isSaving && (
                <LoaderCircle
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
              )}
              {uploadingResume ? "Uploading resume..." : isSaving ? "Creating..." : "Add Job"}
            </button>
          </footer>
        </form>
      </DialogContent>
    </Dialog>
  );
}






