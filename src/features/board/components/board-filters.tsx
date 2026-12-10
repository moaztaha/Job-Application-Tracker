import { Search } from "lucide-react";
import { EMPLOYMENT_TYPES } from "@/src/types/database";
import { BOARD_STATUSES } from "./status-styles";

/**
 * Visual search and filter bar for narrowing applications on the board.
 */
export function BoardFilters() {
  return (
    <section
      aria-label="Search and filter job applications"
      className="flex flex-col gap-3 rounded-[12px] border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="relative flex-1 max-w-md">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-[#64748B]"
          aria-hidden="true"
        />
        <input
          id="board-search"
          type="search"
          aria-label="Search job title or company"
          placeholder="Search job title or company..."
          className="w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8F9FF] py-2 pl-10 pr-3.5 text-[14px] leading-[20px] font-normal text-[#111827] placeholder:text-[#64748B]/70 focus:border-[#4F46E5] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <select
          id="filter-status"
          aria-label="Filter by Status"
          defaultValue=""
          className="rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-[14px] leading-[20px] font-normal text-[#111827] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
        >
          <option value="">All Statuses</option>
          {BOARD_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <select
          id="filter-employment-type"
          aria-label="Filter by Employment Type"
          defaultValue=""
          className="rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-[14px] leading-[20px] font-normal text-[#111827] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
        >
          <option value="">All Job Types</option>
          {EMPLOYMENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        <select
          id="sort-applications"
          aria-label="Sort applications"
          defaultValue="applied_date_desc"
          className="rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-[14px] leading-[20px] font-normal text-[#111827] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
        >
          <option value="applied_date_desc">Newest Applied</option>
          <option value="applied_date_asc">Oldest Applied</option>
          <option value="updated_at_desc">Recently Updated</option>
        </select>
      </div>
    </section>
  );
}
