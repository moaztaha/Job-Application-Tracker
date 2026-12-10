"use client";


import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { AuthCardShell } from "./auth-card-shell";
import { AuthInputField } from "./auth-input-field";
import { loginSchema, type LoginInput } from "../schemas/auth.schema";
import { signIn } from "../services/auth.service";

export function LoginView() {
  const router = useRouter();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginInput) {
    const errorMessage = "Unable to sign in. Check your email and password, then try again.";
    try {
      const { error } = await signIn(values);
      if (error) {
        toast.error(errorMessage, { id: "auth-login-error" });
        return;
      }
    } catch {
      toast.error(errorMessage, { id: "auth-login-error" });
      return;
    }
    toast.success("Signed in successfully.");
    router.replace("/board");
    router.refresh();
  }

  return (
    <AuthCardShell title="Welcome back" subtitle="Sign in to continue tracking your job applications." dividerText="sign in with email" footerPrompt="Don't have an account?" footerLinkLabel="Create account" footerLinkHref="/signup">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <AuthInputField id="login-email" label="Email address" type="email" autoComplete="email" placeholder="maya@careerflow.app" icon={<Mail className="h-[18px] w-[18px]" />} registration={register("email")} error={errors.email?.message} />
        <AuthInputField id="login-password" label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" icon={<Lock className="h-[18px] w-[18px]" />} registration={register("password")} error={errors.password?.message} />
        <button type="submit" disabled={isSubmitting} className="mt-2 flex w-full items-center justify-center rounded-[10px] bg-[#4F46E5] px-5 py-2.5 text-[#FFFFFF] shadow-xs transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2">
          {isSubmitting && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
          <span className="text-[14px] leading-[20px] font-semibold">{isSubmitting ? "Signing in..." : "Sign In"}</span>
        </button>
      </form>
    </AuthCardShell>
  );
}






