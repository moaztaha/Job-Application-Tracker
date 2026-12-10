import type { ReactNode } from "react";
import Link from "next/link";
import { Instrument_Sans, Red_Hat_Text } from "next/font/google";
import { Briefcase } from "lucide-react";

const redHatText = Red_Hat_Text({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-red-hat-text" });
const instrumentSans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-instrument-sans" });

export type AuthCardShellProps = {
  title: string;
  subtitle: string;
  dividerText: string;
  footerPrompt: string;
  footerLinkLabel: string;
  footerLinkHref: string;
  children: ReactNode;
};

export function AuthCardShell({ title, subtitle, dividerText, footerPrompt, footerLinkLabel, footerLinkHref, children }: AuthCardShellProps) {
  return (
    <main className={`${redHatText.variable} ${instrumentSans.variable} min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-[#F8F9FF] text-[#111827] [font-family:var(--font-instrument-sans),sans-serif] antialiased`}>
      <div className="w-full max-w-[440px]">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/" className="inline-flex items-center gap-2.5 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#4F46E5] text-[#FFFFFF] shadow-xs"><Briefcase className="h-[22px] w-[22px]" aria-hidden="true" /></span>
            <span className="[font-family:var(--font-red-hat-text),sans-serif] text-[22px] leading-[28px] tracking-[-0.25px] font-semibold text-[#111827]">Job Tracker</span>
          </Link>
        </div>
        <section className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-8 shadow-xs">
          <header className="mb-6 text-center">
            <h1 className="[font-family:var(--font-red-hat-text),sans-serif] text-[22px] leading-[28px] tracking-[-0.25px] font-semibold text-[#111827]">{title}</h1>
            <p className="mt-1.5 text-[14px] leading-[20px] font-normal text-[#64748B]">{subtitle}</p>
          </header>
          <div className="my-6 flex items-center gap-3"><div className="h-px flex-1 bg-[#E2E8F0]" /><span className="text-[13px] leading-[18px] font-normal text-[#64748B]">{dividerText}</span><div className="h-px flex-1 bg-[#E2E8F0]" /></div>
          {children}
          <p className="mt-6 text-center text-[13px] leading-[18px] font-normal text-[#64748B]">{footerPrompt}<Link href={footerLinkHref} className="ml-1 text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-[#4F46E5] hover:text-[#4338CA]">{footerLinkLabel}</Link></p>
        </section>
      </div>
    </main>
  );
}
