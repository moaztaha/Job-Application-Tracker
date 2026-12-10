"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Instrument_Sans,
  Red_Hat_Text,
  Spline_Sans_Mono,
} from "next/font/google";
import { Briefcase, Menu } from "lucide-react";
import { ThemeToggle } from "@/src/components/ui/theme-toggle";
import { LogoutButton } from "@/src/features/auth/components/logout-button";
import { createClient } from "@/src/lib/supabase/client";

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

export default function MarketingLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let disposed = false;
    let authEventReceived = false;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      authEventReceived = true;
      if (!disposed) {
        setIsAuthenticated(Boolean(session?.user));
        setAuthReady(true);
      }
    });

    void supabase.auth.getUser().then(({ data: { user }, error }) => {
      if (!disposed && !authEventReceived) {
        setIsAuthenticated(!error && Boolean(user));
        setAuthReady(true);
      }
    });

    return () => {
      disposed = true;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <div
      className={`${redHatText.variable} ${instrumentSans.variable} ${splineSansMono.variable} min-h-screen flex flex-col bg-[#F8F9FF] text-[#111827] [font-family:var(--font-instrument-sans),sans-serif] antialiased`}
    >
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#FFFFFF]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#4F46E5] text-[#FFFFFF] shadow-xs">
              <Briefcase className="h-[20px] w-[20px]" aria-hidden="true" />
            </span>
            <span className="[font-family:var(--font-red-hat-text),sans-serif] text-[18px] leading-[24px] tracking-[-0.15px] font-semibold text-[#111827]">
              Job Tracker
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Primary navigation"
          />

          <div className="hidden md:flex items-center gap-2 ">
            <ThemeToggle className="cursor-pointer" />
            {!authReady ? null : isAuthenticated ? (
              <LogoutButton className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#4F46E5] px-5 py-2.5 text-[#FFFFFF] shadow-xs transition-colors duration-150 ease-out hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60" />
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-[10px] px-4 py-2.5 [font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#111827] hover:bg-[#EEF2FF] hover:text-[#4338CA] transition-colors duration-150 ease-out cursor-pointer"
                >
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center rounded-[10px] bg-[#4F46E5] px-5 py-2.5 text-[#FFFFFF] shadow-xs transition-colors duration-150 ease-out hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 cursor-pointer"
                >
                  <span className="[font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold">
                    Get Started
                  </span>
                </Link>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              id="mobile-nav-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] text-[#111827]"
            >
              <Menu className="h-[22px] w-[22px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-nav-menu"
          className={`${mobileMenuOpen ? "block" : "hidden"} border-t border-[#E2E8F0] bg-[#FFFFFF] px-6 py-4 md:hidden`}
        >
          <div className="flex flex-col gap-3">
            <Link
              href="/#features"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 [font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#64748B]"
            >
              Features
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 [font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#64748B]"
            >
              How It Works
            </Link>
            <div className="mt-2 flex flex-col gap-2 pt-3 border-t border-[#E2E8F0]">
              {!authReady ? null : isAuthenticated ? (
                <LogoutButton
                  onLoggedOut={() => setMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#4F46E5] px-4 py-2.5 [font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#FFFFFF] hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
                />
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 [font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#111827]"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center rounded-[10px] bg-[#4F46E5] px-4 py-2.5 [font-family:var(--font-instrument-sans),sans-serif] text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#FFFFFF]"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-6 py-6 sm:flex-row">
          <p className="[font-family:var(--font-instrument-sans),sans-serif] text-[13px] leading-[18px] tracking-[0px] font-normal text-[#64748B]">
            © 2026 CareerFlow. Built for modern job seekers.
          </p>
        </div>
      </footer>
    </div>
  );
}
