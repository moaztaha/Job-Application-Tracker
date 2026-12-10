import type { ReactNode } from "react";
import { Plus } from "lucide-react";

export type BoardHeaderProps = {
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  actionSlot?: ReactNode;
};

/**
 * Top header bar for the Kanban Board workspace with page title, subtitle, and primary CTA.
 */
export function BoardHeader({
  title = "Job Applications",
  subtitle = "Track active roles across every stage of your search.",
  actionLabel = "Add Job",
  actionSlot,
}: BoardHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="[font-family:var(--font-red-hat-text),sans-serif] text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-[#111827]">
          {title}
        </h1>
        <p className="mt-1 text-[14px] leading-[20px] font-normal text-[#64748B]">
          {subtitle}
        </p>
      </div>

      {actionSlot ?? (
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#4F46E5] px-4 py-2.5 text-[#FFFFFF] shadow-xs transition-colors duration-150 ease-out hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 self-start sm:self-auto"
        >
          <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
          <span className="text-[14px] leading-[20px] font-semibold">{actionLabel}</span>
        </button>
      )}
    </header>
  );
}
