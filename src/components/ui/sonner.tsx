"use client";
import type { CSSProperties } from "react";
import { Toaster as SonnerToaster, type ToasterProps } from "sonner";
import { useTheme } from "@/src/components/providers/theme-provider";

export function Toaster(props: Omit<ToasterProps, "theme" | "style">) {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const style = {
    "--normal-bg": dark ? "#121524" : "#ffffff",
    "--normal-border": dark ? "#262b45" : "#e2e8f0",
    "--normal-text": dark ? "#f1f5f9" : "#111827",
    "--success-bg": dark ? "#10251a" : "#f0fdf4",
    "--success-border": dark ? "#14532d" : "#bbf7d0",
    "--success-text": dark ? "#86efac" : "#166534",
    "--error-bg": dark ? "#2b171b" : "#fef2f2",
    "--error-border": dark ? "#7f1d1d" : "#fecaca",
    "--error-text": dark ? "#fca5a5" : "#b91c1c",
    "--warning-bg": dark ? "#292315" : "#fffbeb",
    "--warning-border": dark ? "#713f12" : "#fde68a",
    "--warning-text": dark ? "#fcd34d" : "#92400e",
  } as CSSProperties;

  return (
    <SonnerToaster
      theme={theme}
      position="top-right"
      richColors
      closeButton
      style={style}
      toastOptions={{
        classNames: {
          toast: "!rounded-[12px] !font-sans !shadow-lg",
          title: "!font-semibold",
        },
      }}
      {...props}
    />
  );
}
