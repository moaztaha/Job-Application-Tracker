"use client";

import {
  BriefcaseBusiness,
  CalendarCheck2,
  CircleCheck,
  CircleX,
} from "lucide-react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { useStats } from "@/src/features/stats/hooks/use-stats";
import { StatsChartSkeleton } from "@/src/features/stats/components/stats-chart-skeleton";
import { Skeleton } from "@/src/components/ui/skeleton";
import { STATUSES } from "@/src/features/stats/utils/stats";
import type { JobStatus } from "@/src/features/jobs/types/job";

const STATUS_DOT_CLASSES: Record<JobStatus, string> = {
  Applied: "bg-[#4F46E5]",
  Interview: "bg-[#F59E0B]",
  Offer: "bg-[#22C55E]",
  Rejected: "bg-[#EF4444]",
};

const cards = [
  {
    label: "Total Applications",
    icon: BriefcaseBusiness,
    iconClassName: "bg-[#EEF2FF] text-[#4338CA]",
    stat: "total",
  },
  {
    label: "Interviews",
    icon: CalendarCheck2,
    iconClassName: "bg-[#FEF3C7] text-[#92400E]",
    stat: "Interview",
  },
  {
    label: "Offers",
    icon: CircleCheck,
    iconClassName: "bg-[#DCFCE7] text-[#166534]",
    stat: "Offer",
  },
  {
    label: "Rejected Applications",
    icon: CircleX,
    iconClassName: "bg-[#FEE2E2] text-[#991B1B]",
    stat: "Rejected",
  },
] as const;

function StatsCards({
  total,
  counts,
  loading,
  unavailable,
}: {
  total: number;
  counts: Record<JobStatus, number>;
  loading: boolean;
  unavailable: boolean;
}) {
  return (
    <section
      aria-label="Application summary"
      aria-busy={loading}
      className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map(({ label, icon: Icon, iconClassName, stat }) => (
        <article
          key={label}
          className="flex flex-col justify-between gap-3 rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[12px] leading-4 font-semibold text-[#64748B]">
              {label}
            </h2>
            <span
              className={"inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] " + iconClassName}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
          </div>
          {loading ? (
            <Skeleton className="h-9 w-16 rounded-md" />
          ) : unavailable ? (
            <p className="text-[28px] leading-9 font-bold tabular-nums text-[#64748B]">
              N/A
            </p>
          ) : (
            <p className="text-[28px] leading-9 font-bold tabular-nums text-[#111827]">
              {stat === "total" ? total : counts[stat]}
            </p>
          )}
        </article>
      ))}
    </section>
  );
}
function StatusBreakdown({
  data,
  total,
}: {
  data: Array<{ status: JobStatus; count: number; color: string }>;
  total: number;
}) {
  return (
    <section className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="[font-family:var(--font-red-hat-text),sans-serif] text-[18px] leading-6 font-semibold text-[#111827]">
          Applications by Status
        </h2>
        <p className="mt-1 text-[13px] leading-[18px] text-[#64748B]">
          Current pipeline distribution
        </p>
      </div>

      {total === 0 ? (
        <div className="flex min-h-[230px] flex-col items-center justify-center gap-2 text-center">
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-[18px] border-[#E2E8F0]">
            <div className="flex flex-col items-center">
              <span className="text-[28px] leading-9 font-bold tabular-nums text-[#111827]">
                0
              </span>
              <span className="text-[13px] leading-[18px] text-[#64748B]">
                Total
              </span>
            </div>
          </div>
          <p className="mt-2 text-sm text-[#64748B]">
            Your application status breakdown will appear here.
          </p>
          <ul className="mt-3 grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
            {STATUSES.map((status) => (
              <li key={status} className="flex items-center justify-center gap-2 text-sm text-[#64748B]"><span className={"h-2.5 w-2.5 rounded-full " + STATUS_DOT_CLASSES[status]} aria-hidden="true" />
                {status}: 0
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(220px,0.8fr)_minmax(260px,1fr)]">
          <div className="relative mx-auto h-[240px] w-full max-w-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="count"
                  nameKey="status"
                  innerRadius="66%"
                  outerRadius="88%"
                  paddingAngle={2}
                  stroke="none"
                  isAnimationActive={false}
                >
                  {data.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [
                    value ?? 0,
                    String(name ?? "Applications"),
                  ]}
                  contentStyle={{
                    borderRadius: 10,
                    borderColor: "var(--theme-border)",
                    backgroundColor: "var(--theme-surface)",
                    color: "var(--theme-text-primary)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[28px] leading-9 font-bold tabular-nums text-[#111827]">
                {total}
              </span>
              <span className="text-[13px] leading-[18px] text-[#64748B]">
                Total
              </span>
            </div>
          </div>

          <ul
            aria-label="Application counts by status"
            className="flex w-full flex-col gap-2.5"
          >
            {STATUSES.map((status) => {
              const item = data.find((entry) => entry.status === status);
              return (
                <li
                  key={status}
                  className="flex items-center justify-between gap-4 rounded-[10px] px-3 py-3"
                >
                  <span className="flex items-center gap-2.5 text-[14px] leading-5 text-[#111827]">
                    <span
                      className={"h-2.5 w-2.5 rounded-full " + STATUS_DOT_CLASSES[status]}
                      aria-hidden="true"
                    />
                    {status}
                  </span>
                  <span className="font-[family-name:var(--font-spline-sans-mono)] text-[13px] leading-[18px] font-medium tabular-nums text-[#64748B]">
                    {item?.count ?? 0}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

export function StatsView() {
  const {
    data: jobs,
    stats,
    isLoading,
    isError,
    refetch,
  } = useStats();
  const counts = Object.fromEntries(
    stats.byStatus.map(({ status, count }) => [status, count]),
  ) as Record<JobStatus, number>;
  const isInitialLoading = isLoading && !jobs;
  const unavailable = isError && !jobs;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <header>
        <h1 className="[font-family:var(--font-red-hat-text),sans-serif] text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-[#111827]">
          Your Job Search Statistics
        </h1>
        <p className="mt-1 text-[14px] leading-5 text-[#64748B]">
          Monitor your applications and track your progress.
        </p>
      </header>

      <StatsCards
        total={stats.total}
        counts={counts}
        loading={isInitialLoading}
        unavailable={unavailable}
      />

      {isInitialLoading ? (
        <StatsChartSkeleton />
      ) : unavailable ? (
        <section
          role="alert"
          className="rounded-[16px] border border-red-200 bg-white p-6 text-sm text-[#475569]"
        >
          <p>Unable to load your application statistics.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 rounded-[10px] bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </section>
      ) : (
        <StatusBreakdown data={stats.byStatus} total={stats.total} />
      )}
    </main>
  );
}
