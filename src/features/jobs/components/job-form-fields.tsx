"use client";

import { CalendarDays, Link2, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { EMPLOYMENT_TYPES, JOB_STATUSES } from "@/src/types/database";
import type { JobCreateValues } from "@/src/features/jobs/schemas/job.schema";

const inputClassName = "w-full rounded-[8px] border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm leading-5 text-[#111827] placeholder:text-[#64748B]/70 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20";

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  const errorId = `${htmlFor}-error`;
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-xs font-semibold tracking-[0.2px] text-[#111827]">
        {label}{required && <span className="ml-1 text-red-700" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && <p id={errorId} className="text-xs text-red-700" role="alert">{error}</p>}
    </div>
  );
}

export function JobFormFields({
  register,
  errors,
  includeStatus = false,
}: {
  register: UseFormRegister<JobCreateValues>;
  errors: FieldErrors<JobCreateValues>;
  includeStatus?: boolean;
}) {
  return (
    <>
      {includeStatus && (
        <Field label="Status" htmlFor="job-status" error={errors.status?.message}>
          <select id="job-status" className={inputClassName} {...register("status")}>
            {JOB_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </Field>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Job Title" htmlFor="new-job-title" required error={errors.job_title?.message}>
          <input id="new-job-title" required aria-required="true" placeholder="e.g. Senior Frontend Engineer" aria-invalid={Boolean(errors.job_title)} aria-describedby={errors.job_title ? "new-job-title-error" : undefined} className={inputClassName} {...register("job_title")} />
        </Field>
        <Field label="Company" htmlFor="new-job-company" required error={errors.company?.message}>
          <input id="new-job-company" required aria-required="true" placeholder="e.g. Stripe" aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "new-job-company-error" : undefined} className={inputClassName} {...register("company")} />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Applied Date" htmlFor="new-job-date" required error={errors.applied_date?.message}>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
            <input id="new-job-date" type="date" required aria-required="true" aria-invalid={Boolean(errors.applied_date)} aria-describedby={errors.applied_date ? "new-job-date-error" : undefined} className={`${inputClassName} pr-10 font-mono tabular-nums`} {...register("applied_date")} />
          </div>
        </Field>
        <Field label="Employment Type" htmlFor="new-job-type" error={errors.employment_type?.message}>
          <select id="new-job-type" defaultValue="" aria-invalid={Boolean(errors.employment_type)} aria-describedby={errors.employment_type ? "new-job-type-error" : undefined} className={inputClassName} {...register("employment_type", { setValueAs: (value: string) => value || null })}>
            <option value="">Select type (optional)</option>
            {EMPLOYMENT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Location" htmlFor="new-job-location" error={errors.location?.message}>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
            <input id="new-job-location" placeholder="e.g. San Francisco, CA" aria-invalid={Boolean(errors.location)} aria-describedby={errors.location ? "new-job-location-error" : undefined} className={`${inputClassName} pl-10`} {...register("location")} />
          </div>
        </Field>
        <Field label="Job Posting URL" htmlFor="new-job-url" error={errors.job_url?.message}>
          <div className="relative">
            <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
            <input id="new-job-url" type="url" placeholder="https://company.com/jobs/role" aria-invalid={Boolean(errors.job_url)} aria-describedby={errors.job_url ? "new-job-url-error" : undefined} className={`${inputClassName} pl-10`} {...register("job_url")} />
          </div>
        </Field>
      </div>
      <Field label="Job Description" htmlFor="new-job-description" error={errors.description?.message}>
        <textarea id="new-job-description" rows={4} placeholder="Paste the role overview or key responsibilities..." aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "new-job-description-error" : undefined} className={`${inputClassName} resize-y`} {...register("description")} />
      </Field>
    </>
  );
}
