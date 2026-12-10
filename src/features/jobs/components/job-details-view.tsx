"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  Download,
  ExternalLink,
  FileText,
  LoaderCircle,
  MapPin,
  Pencil,
  RotateCw,
  WandSparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import { DeleteJobConfirmationDialog } from "@/src/features/jobs/components/delete-job-confirmation-dialog";
import { JobEditForm } from "@/src/features/jobs/components/job-edit-form";
import { JobDetailsSkeleton } from "@/src/features/jobs/components/job-details-skeleton";
import { useJob } from "@/src/features/jobs/hooks/use-jobs";
import { JobsApiError, getJobResumeUrl } from "@/src/features/jobs/services/jobs.api";
import { BOARD_STATUS_STYLES } from "@/src/features/board/components/status-styles";
import { resumeFileName } from "@/src/features/jobs/utils/resume-file";

function formatAppliedDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(year, month - 1, day));
}

function readableUrl(value: string) {
  try {
    const url = new URL(value);
    return `${url.host}${url.pathname}${url.search}`;
  } catch {
    return value;
  }
}

export function JobDetailsView({ jobId }: { jobId: string }) {
  const { data: job, error, isLoading, refetch } = useJob(jobId);
  const [editing, setEditing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [resumeAction, setResumeAction] = useState<"view" | "download" | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);

  async function openResume(download: boolean) {
    setResumeError(null);
    setResumeAction(download ? "download" : "view");
    const newWindow = window.open("about:blank", "_blank");
    if (newWindow) newWindow.opener = null;
    try {
      const url = await getJobResumeUrl(jobId, download);
      if (newWindow) newWindow.location.href = url;
      else window.location.assign(url);
    } catch {
      newWindow?.close();
      setResumeError("Could not open this resume. Please try again.");
    } finally {
      setResumeAction(null);
    }
  }

  if (!job && isLoading) {
    return <JobDetailsSkeleton />;
  }

  const isNotFound = error instanceof JobsApiError && error.status === 404;
  if (!job) {
    return (
      <section className="mx-auto flex w-full max-w-2xl flex-col items-center rounded-[16px] border border-[#E2E8F0] bg-white px-6 py-12 text-center shadow-sm">
        <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]"><BriefcaseBusiness className="h-6 w-6" aria-hidden="true" /></span>
        <h1 className="font-[var(--font-red-hat-text),sans-serif] text-xl font-semibold text-[#111827]">{isNotFound ? "Job not found" : "Unable to load job details"}</h1>
        <p className="mt-2 max-w-md text-sm leading-5 text-[#64748B]">{isNotFound ? "This job application may have been removed or you may not have access to it." : "Something went wrong while loading this application. Please try again."}</p>
        <button type="button" onClick={() => void refetch()} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA]"><RotateCw className="h-4 w-4" aria-hidden="true" /> Try again</button>
        <Link href="/board" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#4338CA]"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Board</Link>
      </section>
    );
  }

  if (editing) {
    return (
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
        <Link href="/board" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#64748B] transition-colors hover:text-[#4F46E5]"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Board</Link>
        <JobEditForm
          key={job.id}
          job={job}
          onCancel={() => setEditing(false)}
          onSaved={(warning) => {
            setFeedback(warning ?? null);
            setEditing(false);
          }}
        />
      </div>
    );
  }

  const statusStyle = BOARD_STATUS_STYLES[job.status];
  const companyInitial = job.company.trim().charAt(0).toUpperCase() || "J";
  const resumeName = job.resume_path ? resumeFileName(job.resume_path) : null;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/board" className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] transition-colors hover:text-[#4F46E5]"><ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" /> Back to Board</Link>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => { setFeedback(null); setEditing(true); }} className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#F8F9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"><Pencil className="h-4 w-4" aria-hidden="true" /> Update</button>
          <DeleteJobConfirmationDialog jobId={job.id} jobTitle={job.job_title} />
        </div>
      </div>

      {feedback && <p role="status" className="rounded-[10px] border border-[#C7D2FE] bg-[#EEF2FF] px-4 py-3 text-sm text-[#3730A3]">{feedback}</p>}

      <section className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] border border-[#E2E8F0] font-[var(--font-red-hat-text),sans-serif] text-[22px] font-semibold ${statusStyle.avatarClassName}`} aria-hidden="true">{companyInitial}</div>
            <div className="min-w-0">
              <h1 className="font-[var(--font-red-hat-text),sans-serif] text-[24px] font-bold leading-8 tracking-[-0.35px] text-[#111827] sm:text-[28px]">{job.job_title}</h1>
              <p className="mt-0.5 text-base leading-6 text-[#64748B]">{job.company}</p>
            </div>
          </div>
          <span role="status" className={`inline-flex items-center gap-2 self-start rounded-full px-3.5 py-1.5 text-xs font-semibold sm:self-auto ${statusStyle.pillClassName}`}><span className={`h-2 w-2 rounded-full ${statusStyle.dotClassName}`} aria-hidden="true" />{job.status}</span>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <section className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 font-[var(--font-red-hat-text),sans-serif] text-lg font-semibold leading-6 text-[#111827]">Job Information</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InfoItem icon={<MapPin className="h-[18px] w-[18px]" aria-hidden="true" />} label="Location">{job.location || "Not specified"}</InfoItem>
              <InfoItem icon={<BriefcaseBusiness className="h-[18px] w-[18px]" aria-hidden="true" />} label="Employment Type">{job.employment_type || "Not specified"}</InfoItem>
              <InfoItem icon={<CalendarDays className="h-[18px] w-[18px]" aria-hidden="true" />} label="Applied Date" mono>{formatAppliedDate(job.applied_date)}</InfoItem>
              <InfoItem icon={<ExternalLink className="h-[18px] w-[18px]" aria-hidden="true" />} label="Job Posting URL">
                {job.job_url ? <a href={job.job_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 break-all text-sm text-[#4F46E5] hover:text-[#4338CA]">{readableUrl(job.job_url)}<ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" /></a> : "Not provided"}
              </InfoItem>
            </div>
          </section>

          <section className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-2"><WandSparkles className="h-4 w-4 text-[#64748B]" aria-hidden="true" /><h2 className="font-[var(--font-red-hat-text),sans-serif] text-lg font-semibold leading-6 text-[#111827]">Job Description</h2></div>
            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-[#334155]">{job.description || "No description provided."}</p>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <section className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 font-[var(--font-red-hat-text),sans-serif] text-lg font-semibold leading-6 text-[#111827]">CV / Resume (PDF)</h2>
            {resumeName ? (
              <div className="flex items-center gap-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8F9FF] p-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-red-100 text-red-700"><FileText className="h-5 w-5" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-[#111827]" title={resumeName}>{resumeName}</p><p className="text-[13px] leading-[18px] text-[#64748B]">PDF Document</p></div>
              </div>
            ) : (
              <div className="flex flex-col items-center rounded-[10px] border border-dashed border-[#CBD5E1] bg-[#F8F9FF] px-4 py-7 text-center"><FileText className="mb-2 h-6 w-6 text-[#94A3B8]" aria-hidden="true" /><p className="text-sm font-medium text-[#475569]">No resume attached</p><p className="mt-1 text-xs text-[#64748B]">You can add one in Update mode.</p></div>
            )}
            {resumeName && <div className="mt-4 flex items-center gap-2">
              <button type="button" disabled={resumeAction !== null} onClick={() => void openResume(false)} className="flex flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#F8F9FF] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">{resumeAction === "view" ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <FileText className="h-4 w-4" aria-hidden="true" />} View</button>
              <button type="button" disabled={resumeAction !== null} onClick={() => void openResume(true)} className="flex flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#4338CA] transition-colors hover:bg-[#E0E7FF] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">{resumeAction === "download" ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Download className="h-4 w-4" aria-hidden="true" />} Download</button>
            </div>}
            {resumeError && <p role="alert" className="mt-3 text-xs text-red-700">{resumeError}</p>}
          </section>
        </aside>
      </div>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  mono = false,
  children,
}: {
  icon: ReactNode;
  label: string;
  mono?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-[12px] border border-[#E2E8F0] bg-[#F8F9FF] p-4">
      <div className="mb-1 flex items-center gap-2 text-[#64748B]">{icon}<span className="text-xs font-semibold tracking-[0.2px]">{label}</span></div>
      <div className={`break-words text-sm leading-5 text-[#111827] ${mono ? "font-mono tabular-nums" : ""}`}>{children}</div>
    </div>
  );
}



