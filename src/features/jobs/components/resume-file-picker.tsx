"use client";

import { useId, type ChangeEvent } from "react";
import { FileUp } from "lucide-react";
import { validateResumeFile } from "@/src/features/jobs/utils/resume-file";

export function ResumeFilePicker({
  file,
  existingFileName,
  error,
  onFileChange,
  onErrorChange,
}: {
  file: File | null;
  existingFileName?: string | null;
  error: string | null;
  onFileChange: (file: File | null) => void;
  onErrorChange: (error: string | null) => void;
}) {
  const id = useId();

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.currentTarget.files?.[0] ?? null;
    const validationError = selected ? validateResumeFile(selected) : null;
    onErrorChange(validationError);
    if (validationError) {
      onFileChange(null);
      event.currentTarget.value = "";
      return;
    }
    onFileChange(selected);
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold tracking-[0.2px] text-[#111827]">CV / Resume (PDF)</label>
      <label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-3 rounded-[10px] border border-dashed border-[#CBD5E1] bg-[#F8F9FF] p-3.5 transition-colors hover:border-[#4F46E5] hover:bg-[#EEF2FF]/50">
        <span className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF2FF] text-[#4338CA]"><FileUp className="h-5 w-5" aria-hidden="true" /></span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-semibold text-[#111827]">{file?.name ?? existingFileName ?? "Upload resume PDF (optional)"}</span>
            <span className="block text-[13px] leading-[18px] text-[#64748B]">{file ? `${Math.max(1, Math.round(file.size / 1024))} KB · Ready to upload` : existingFileName ? "Current resume stays attached unless you choose a replacement." : "PDF up to 5 MB"}</span>
          </span>
        </span>
        <span className="shrink-0 rounded-[8px] border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827]">Browse</span>
        <input id={id} type="file" accept=".pdf,application/pdf" className="sr-only" onChange={handleChange} />
      </label>
      {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
