import { ThemeToggle } from "@/src/components/ui/theme-toggle";

export function DashboardHeader({ title }: { title: string }) {
  return (
    <header className="flex min-h-10 items-center justify-between gap-4">
      <h1 className="[font-family:var(--font-red-hat-text),sans-serif] text-xl font-semibold leading-7 text-[#111827]">
        {title}
      </h1>
      <ThemeToggle />
    </header>
  );
}
