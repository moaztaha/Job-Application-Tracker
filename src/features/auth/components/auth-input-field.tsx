"use client";

import { useState, type ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";

export type AuthInputFieldProps = {
  id: string;
  label: string;
  type: "text" | "email" | "password";
  placeholder: string;
  autoComplete?: string;
  icon: ReactNode;
  registration: UseFormRegisterReturn;
  error?: string;
};

export function AuthInputField({
  id, label, type, placeholder, autoComplete, icon, registration, error,
}: AuthInputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-[#111827]" htmlFor={id}>
        {label}
      </label>
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3.5 text-[#64748B]" aria-hidden="true">{icon}</span>
        <input
          {...registration}
          id={id}
          type={inputType}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-[10px] border ${error ? "border-[#DC2626]" : "border-[#E2E8F0]"} bg-[#FFFFFF] py-2.5 pl-10 ${isPassword ? "pr-10" : "pr-3.5"} text-[14px] leading-[20px] font-normal text-[#111827] placeholder:text-[#64748B]/70 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20`}
        />
        {isPassword && (
          <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((prev) => !prev)} className="absolute right-3 text-[#64748B] hover:text-[#111827]">
            {showPassword ? <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" /> : <Eye className="h-[18px] w-[18px]" aria-hidden="true" />}
          </button>
        )}
      </div>
      {error && <p id={`${id}-error`} className="text-xs text-red-600" role="alert">{error}</p>}
    </div>
  );
}
