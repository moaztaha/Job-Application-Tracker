"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Instrument_Sans,
  Red_Hat_Text,
  Spline_Sans_Mono,
} from "next/font/google";
import {
  BarChart3,
  Briefcase,
  Menu,
  SquareKanban,
  User,
  X,
} from "lucide-react";
import { DashboardHeader } from "@/src/components/layout/dashboard-header";
import { LogoutButton } from "@/src/features/auth/components/logout-button";

const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-red-hat-text",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-spline-sans-mono",
});

export default function DashboardLayoutClient({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isBoardActive = pathname === "/board" || pathname.startsWith("/jobs");
  const isStatsActive = pathname === "/stats";
  const isBoardPage = pathname === "/board";
  const dashboardTitle =
    pathname === "/stats"
      ? "Stats"
      : pathname === "/settings"
        ? "Settings"
        : pathname.startsWith("/jobs/")
          ? "Job Details"
          : "Dashboard";

  return (
    <div
      className={`${redHatText.variable} ${instrumentSans.variable} ${splineSansMono.variable} min-h-screen flex flex-col lg:flex-row bg-[#F8F9FF] text-[#111827] [font-family:var(--font-instrument-sans),sans-serif] antialiased`}
    >
      {/* Mobile Top Bar */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 lg:hidden">
        <Link href="/board" className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#4F46E5] text-[#FFFFFF]">
            <Briefcase className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span className="[font-family:var(--font-red-hat-text),sans-serif] text-[18px] leading-[24px] tracking-[-0.15px] font-semibold text-[#111827]">
            Job Tracker
          </span>
        </Link>
        <button
          type="button"
          aria-label={sidebarOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={sidebarOpen}
          aria-controls="app-sidebar"
          onClick={() => setSidebarOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] text-[#111827]"
        >
          {sidebarOpen ? (
            <X className="h-[20px] w-[20px]" aria-hidden="true" />
          ) : (
            <Menu className="h-[20px] w-[20px]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-[#111827]/30 lg:hidden"
        />
      )}

      {/* Fixed Sidebar */}
      <aside
        id="app-sidebar"
        className={`${
          sidebarOpen
            ? "fixed inset-y-0 left-0 z-40 flex w-64 flex-col justify-between"
            : "hidden"
        } lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between border-r border-[#E2E8F0] bg-[#FFFFFF] min-h-screen p-5`}
      >
        <div className="flex flex-col gap-8">
          <Link
            href="/board"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2.5 px-2"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#4F46E5] text-[#FFFFFF] shadow-xs">
              <Briefcase className="h-[20px] w-[20px]" aria-hidden="true" />
            </span>
            <span className="[font-family:var(--font-red-hat-text),sans-serif] text-[18px] leading-[24px] tracking-[-0.15px] font-semibold text-[#111827]">
              Job Tracker
            </span>
          </Link>

          <nav
            className="flex flex-col gap-1.5"
            aria-label="Dashboard navigation"
          >
            <Link
              href="/"
              onClick={() => setSidebarOpen(false)}
              aria-current={isStatsActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] leading-[20px] font-semibold transition-colors duration-150 ease-out ${
                isStatsActive
                  ? "bg-[#EEF2FF] text-[#4338CA]"
                  : "text-[#64748B] hover:bg-[#F8F9FF] hover:text-[#111827]"
              }`}
            >
              <BarChart3 className="h-[20px] w-[20px]" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <Link
              href="/board"
              onClick={() => setSidebarOpen(false)}
              aria-current={isBoardActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] leading-[20px] font-semibold transition-colors duration-150 ease-out ${
                isBoardActive
                  ? "bg-[#EEF2FF] text-[#4338CA]"
                  : "text-[#64748B] hover:bg-[#F8F9FF] hover:text-[#111827]"
              }`}
            >
              <SquareKanban className="h-[20px] w-[20px]" aria-hidden="true" />
              <span>Board</span>
            </Link>

            <Link
              href="/stats"
              onClick={() => setSidebarOpen(false)}
              aria-current={isStatsActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] leading-[20px] font-semibold transition-colors duration-150 ease-out ${
                isStatsActive
                  ? "bg-[#EEF2FF] text-[#4338CA]"
                  : "text-[#64748B] hover:bg-[#F8F9FF] hover:text-[#111827]"
              }`}
            >
              <BarChart3 className="h-[20px] w-[20px]" aria-hidden="true" />
              <span>Stats</span>
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <LogoutButton
            className="inline-flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] leading-[20px] font-semibold text-[#64748B] transition-colors duration-150 ease-out hover:bg-[#F8F9FF] hover:text-[#111827] disabled:cursor-not-allowed disabled:opacity-60"
          />
          {/* User Profile Placeholder */}
          <div className="flex items-center gap-3 rounded-[12px] border border-[#E2E8F0] bg-[#F8F9FF] p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#EEF2FF] text-[#4338CA]">
              <User className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-[#111827] truncate">
                Account
              </p>
              <p className="text-[13px] leading-[18px] font-normal text-[#64748B] truncate">
                Workspace profile
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 min-w-0 p-6 lg:p-8 flex flex-col gap-6">
        {!isBoardPage && <DashboardHeader title={dashboardTitle} />}
        {children}
      </main>
    </div>
  );
}
