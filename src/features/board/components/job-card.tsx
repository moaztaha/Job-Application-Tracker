"use client";

import type { JobStatus } from "@/src/types/database";
import Link from "next/link";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { BOARD_STATUS_STYLES } from "./status-styles";
import { GripVertical, LoaderCircle } from "lucide-react";

export type JobCardProps = {
  id: string;
  title: string;
  company: string;
  location: string;
  employmentType?: string;
  dateLabel: string;
  status: JobStatus;
  isUpdating?: boolean;
  footerMeta?: string;
};

export function JobCard({
  id,
  title,
  company,
  location,
  employmentType,
  dateLabel,
  status,
  isUpdating = false,
  footerMeta,
}: JobCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id,
    });

  const statusStyle = BOARD_STATUS_STYLES[status];
  const initial = company.trim().charAt(0).toUpperCase() || "J";
  const metadataSummary = employmentType
    ? `${location} · ${employmentType}`
    : location;

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <>
      <div ref={setNodeRef} style={style} className="relative">
        <Link
          href={`/jobs/${id}`}
          aria-label={`View details for ${title} at ${company}`}
          className="block rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
        >
          <article aria-busy={isUpdating} className="block rounded-[12px] border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-xs transition-all duration-150 ease-out hover:border-[#4F46E5]/40 hover:shadow-md">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E2E8F0] [font-family:var(--font-red-hat-text),sans-serif] text-[16px] leading-[22px] font-semibold ${statusStyle.avatarClassName}`}
                  aria-hidden="true"
                >
                  {initial}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[16px] leading-[22px] font-semibold text-[#111827] truncate">
                    {title}
                  </h3>
                  <p className="text-[13px] leading-[18px] font-normal text-[#64748B] truncate">
                    {company}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[13px] leading-[18px] font-normal text-[#64748B] truncate">
                {metadataSummary}
              </span>
              <span className="[font-family:var(--font-spline-sans-mono),monospace] text-[13px] leading-[18px] font-medium text-[#64748B] tabular-nums shrink-0">
                {dateLabel}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2.5 border-t border-[#E2E8F0]">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] leading-[16px] tracking-[0.2px] font-semibold ${statusStyle.pillClassName}`}
              >
                {status}
                {isUpdating && <LoaderCircle className="h-3 w-3 animate-spin" aria-label="Updating status" />}
              </span>
              {footerMeta ? (
                <span className="text-[11px] leading-[14px] tracking-[0.3px] font-semibold text-[#64748B]">
                  {footerMeta}
                </span>
              ) : null}
            </div>
          </article>
        </Link>

        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label="Drag job card"
          className="absolute right-3 top-4 z-10 shrink-0 cursor-grab touch-none rounded-md p-1 text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#475569] active:cursor-grabbing"
        >
          <GripVertical size={18} />
        </button>
      </div>
    </>
  );
}





