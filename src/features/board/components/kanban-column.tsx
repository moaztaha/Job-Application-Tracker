"use client";

import type { ReactNode } from "react";
import { useDroppable } from "@dnd-kit/core";
import type { JobStatus } from "@/src/types/database";
import { BOARD_STATUS_STYLES } from "./status-styles";

export type KanbanColumnProps = {
  status: JobStatus;
  count: number;
  emptyMessage?: string;
  children?: ReactNode;
};

export function KanbanColumn({
  status,
  count,
  emptyMessage = `No applications in ${status}.`,
  children,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  const statusStyle = BOARD_STATUS_STYLES[status];
  const hasContent = Boolean(children);

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col gap-3 rounded-[16px] border p-3.5 transition-colors ${
        isOver
          ? status === "Applied"
            ? "border-[#4F46E5] "
            : status === "Interview"
              ? "border-[#F59E0B] "
              : status === "Offer"
                ? "border-[#22C55E] "
                : "border-[#EF4444] "
          : "border-[#E2E8F0]"
      }`}
      data-column={status}
    >
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full ${statusStyle.dotClassName}`}
            aria-hidden="true"
          />
          <h2 className="[font-family:var(--font-red-hat-text),sans-serif] text-[16px] leading-[22px] font-semibold text-[#111827]">
            {status}
          </h2>
        </div>

        <span
          className={`inline-flex h-6 min-w-[24px] items-center justify-center rounded-full px-2 [font-family:var(--font-spline-sans-mono),monospace] text-[12px] leading-[16px] tracking-[0.2px] font-semibold tabular-nums ${statusStyle.countBadgeClassName}`}
        >
          {count}
        </span>
      </div>

      <div className="flex flex-col gap-3" data-column-cards={status}>
        {hasContent ? (
          children
        ) : (
          <div className="flex min-h-[136px] flex-col items-center justify-center rounded-[12px] border border-dashed border-[#CBD5E1] bg-[#F8F9FF] px-4 py-6 text-center">
            <p className="text-[13px] leading-[18px] font-medium text-[#64748B]">
              {emptyMessage}
            </p>
          </div>
        )}
      </div>

      {isOver && hasContent && (
        <div
          className={`min-h-[136px] rounded-[12px] border-1 border-dashed ${
            status === "Applied"
              ? "border-[#4F46E5]"
              : status === "Interview"
                ? "border-[#F59E0B] "
                : status === "Offer"
                  ? "border-[#22C55E]"
                  : "border-[#EF4444]"
          }`}
        />
      )}
    </div>
  );
}
