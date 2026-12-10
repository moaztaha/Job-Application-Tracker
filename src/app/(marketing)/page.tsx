import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CirclePlay,
  FileText,
  ListChecks,
  SquareKanban,
  TrendingUp,
} from "lucide-react";
import { createClient } from "@/src/lib/supabase/server";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "CareerFlow — Organize Your Job Search",
  description:
    "Track every job application, manage your interview pipeline, and keep resumes and notes in one calm workspace.",
};

export async function TryApplicationLink() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const tryApplicationHref = user ? "/board" : "/login";

  return (
    <Link
      href={tryApplicationHref}
      className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-2.5 text-[#111827] shadow-xs transition-colors duration-150 ease-out hover:bg-[#F8F9FF] hover:border-[#CBD5E1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
    >
      <CirclePlay
        className="h-[18px] w-[18px] text-[#4F46E5]"
        aria-hidden="true"
      />
      <span className="[font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold">
        Try Application
      </span>
    </Link>
  );
}

export default async function MarketingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] px-3.5 py-1.5 [font-family:var(--font-instrument-sans),sans-serif] text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-[#4338CA]">
              <span
                className="h-2 w-2 rounded-full bg-[#4F46E5]"
                aria-hidden="true"
              />
              <span>Built for focused job seekers</span>
            </span>

            <h1 className="[font-family:var(--font-red-hat-text),sans-serif] text-[32px] leading-[38px] tracking-[-0.5px] font-bold lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.75px] text-[#111827] text-balance">
              Land your dream job,{" "}
              <span className="text-[#4F46E5]">stay organized.</span>
            </h1>

            <p className="max-w-prose [font-family:var(--font-instrument-sans),sans-serif] text-[16px] leading-[24px] tracking-[0px] font-normal text-[#64748B] text-pretty">
              Track every job application, manage your interview pipeline, and
              keep resumes and notes in one calm workspace.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#4F46E5] px-5 py-2.5 text-[#FFFFFF] shadow-xs transition-colors duration-150 ease-out hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
              >
                <span className="[font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold">
                  Get Started
                </span>
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </Link>

              <Suspense fallback={<div className="h-10 w-40" />}>
                <TryApplicationLink />
              </Suspense>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-[#64748B]">
              <div className="flex items-center gap-2">
                <ListChecks
                  className="h-[18px] w-[18px] text-[#4F46E5]"
                  aria-hidden="true"
                />
                <span className="[font-family:var(--font-instrument-sans),sans-serif] text-[13px] leading-[18px] tracking-[0px] font-normal">
                  Track applications
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase
                  className="h-[18px] w-[18px] text-[#4F46E5]"
                  aria-hidden="true"
                />
                <span className="[font-family:var(--font-instrument-sans),sans-serif] text-[13px] leading-[18px] tracking-[0px] font-normal">
                  Stay organized
                </span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp
                  className="h-[18px] w-[18px] text-[#4F46E5]"
                  aria-hidden="true"
                />
                <span className="[font-family:var(--font-instrument-sans),sans-serif] text-[13px] leading-[18px] tracking-[0px] font-normal">
                  Make data-driven decisions
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[20px] border border-[#E2E8F0] bg-[#FFFFFF] p-3 shadow-xs">
              <Image
                src="/images/hero-briefcase-3d.jpg"
                alt="3D illustration of a modern indigo briefcase surrounded by job tracking cards"
                width={1200}
                height={896}
                priority
                className="w-full aspect-[4/3] rounded-[16px] object-cover bg-[#F8F9FF]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-12">
            <h2 className="[font-family:var(--font-red-hat-text),sans-serif] text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-[#111827]">
              Everything you need to stay ahead of every interview
            </h2>
            <p className="mt-3 [font-family:var(--font-instrument-sans),sans-serif] text-[16px] leading-[24px] tracking-[0px] font-normal text-[#64748B]">
              Designed to keep your pipeline organized without adding busywork.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
            <article className="flex h-full flex-col gap-4 rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#EEF2FF] text-[#4338CA]">
                <SquareKanban
                  className="h-[22px] w-[22px]"
                  aria-hidden="true"
                />
              </span>
              <h3 className="[font-family:var(--font-red-hat-text),sans-serif] text-[18px] leading-[24px] tracking-[-0.15px] font-semibold text-[#111827]">
                Visual Kanban Board
              </h3>
              <p className="[font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-normal text-[#64748B]">
                Track every role across Saved, Applied, Interview, Offer, and
                Rejected stages with instant search and priority filters.
              </p>
            </article>

            <article className="flex h-full flex-col gap-4 rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#EEF2FF] text-[#4338CA]">
                <FileText className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              <h3 className="[font-family:var(--font-red-hat-text),sans-serif] text-[18px] leading-[24px] tracking-[-0.15px] font-semibold text-[#111827]">
                Notes, Resumes &amp; Logs
              </h3>
              <p className="[font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-normal text-[#64748B]">
                Keep tailored PDF resumes, salary details, recruiter notes, and
                round-by-round interview dates attached to each job.
              </p>
            </article>

            <article className="flex h-full flex-col gap-4 rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#EEF2FF] text-[#4338CA]">
                <BarChart3 className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              <h3 className="[font-family:var(--font-red-hat-text),sans-serif] text-[18px] leading-[24px] tracking-[-0.15px] font-semibold text-[#111827]">
                Clear Search Analytics
              </h3>
              <p className="[font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-normal text-[#64748B]">
                Spot momentum at a glance with weekly application trends, stage
                conversion breakdowns, and top target companies.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[20px] border border-[#E2E8F0] bg-[#EEF2FF]/50 p-8 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div>
              <h2 className="[font-family:var(--font-red-hat-text),sans-serif] text-[22px] leading-[28px] tracking-[-0.25px] font-semibold text-[#111827]">
                How CareerFlow works
              </h2>
              <p className="mt-2 [font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-normal text-[#475569]">
                Three simple habits to turn an overwhelming search into a
                repeatable workflow.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5">
                <span className="[font-family:var(--font-spline-sans-mono),monospace] text-[13px] leading-[18px] tracking-[0px] font-medium text-[#4F46E5]">
                  Step 1
                </span>
                <h3 className="mt-2 [font-family:var(--font-instrument-sans),sans-serif] text-[16px] leading-[22px] tracking-[0px] font-semibold text-[#111827]">
                  Save &amp; Apply
                </h3>
                <p className="mt-1 [font-family:var(--font-instrument-sans),sans-serif] text-[13px] leading-[18px] tracking-[0px] font-normal text-[#64748B]">
                  Add roles with salary, location, and tailored CV.
                </p>
              </div>
              <div className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5">
                <span className="[font-family:var(--font-spline-sans-mono),monospace] text-[13px] leading-[18px] tracking-[0px] font-medium text-[#4F46E5]">
                  Step 2
                </span>
                <h3 className="mt-2 [font-family:var(--font-instrument-sans),sans-serif] text-[16px] leading-[22px] tracking-[0px] font-semibold text-[#111827]">
                  Log Interviews
                </h3>
                <p className="mt-1 [font-family:var(--font-instrument-sans),sans-serif] text-[13px] leading-[18px] tracking-[0px] font-normal text-[#64748B]">
                  Move cards across stages and capture prep notes.
                </p>
              </div>
              <div className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5">
                <span className="[font-family:var(--font-spline-sans-mono),monospace] text-[13px] leading-[18px] tracking-[0px] font-medium text-[#4F46E5]">
                  Step 3
                </span>
                <h3 className="mt-2 [font-family:var(--font-instrument-sans),sans-serif] text-[16px] leading-[22px] tracking-[0px] font-semibold text-[#111827]">
                  Track Progress
                </h3>
                <p className="mt-1 [font-family:var(--font-instrument-sans),sans-serif] text-[13px] leading-[18px] tracking-[0px] font-normal text-[#64748B] text-balance">
                  Review response rates and focus on top leads.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
