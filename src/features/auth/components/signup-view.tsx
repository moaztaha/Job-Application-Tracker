"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Lock, Mail, User } from "lucide-react";
import { toast } from "sonner";
import { AuthCardShell } from "./auth-card-shell";
import { AuthInputField } from "./auth-input-field";
import { signupSchema, type SignupInput } from "../schemas/auth.schema";
import { signUp } from "../services/auth.service";

export function SignupView() {
  const router = useRouter();

  const [confirmationRequired, setConfirmationRequired] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({ resolver: zodResolver(signupSchema) });

  async function onSubmit(values: SignupInput) {
    setConfirmationRequired(false);
    const errorMessage = "Unable to create your account right now. Please try again.";
    let requiresConfirmation = false;
    try {
      const result = await signUp(values);
      if (result.error) {
        toast.error(errorMessage, { id: "auth-signup-error" });
        return;
      }
      requiresConfirmation = !result.data.session;
    } catch {
      toast.error(errorMessage, { id: "auth-signup-error" });
      return;
    }
    if (requiresConfirmation) {
      toast.success("Account created.");
      setConfirmationRequired(true);
      return;
    }
    toast.success("Account created successfully.");
    router.replace("/board");
    router.refresh();
  }

  return (
    <AuthCardShell
      title="Create your account"
      subtitle="Start organizing your job search in under a minute."
      dividerText="sign up with email"
      footerPrompt="Already have an account?"
      footerLinkLabel="Sign in"
      footerLinkHref="/login"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
      >
        <AuthInputField
          id="signup-name"
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Maya Lin"
          icon={<User className="h-[18px] w-[18px]" />}
          registration={register("name")}
          error={errors.name?.message}
        />
        <AuthInputField
          id="signup-email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="maya@careerflow.app"
          icon={<Mail className="h-[18px] w-[18px]" />}
          registration={register("email")}
          error={errors.email?.message}
        />
        <AuthInputField
          id="signup-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a password (8+ characters)"
          icon={<Lock className="h-[18px] w-[18px]" />}
          registration={register("password")}
          error={errors.password?.message}
        />
        {confirmationRequired && (
          <p
            role="status"
            className="rounded-lg bg-indigo-50 px-3 py-2 text-sm text-indigo-800"
          >
            Account created. Check your email to confirm your address, then sign
            in.
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 flex w-full items-center justify-center rounded-[10px] bg-[#4F46E5] px-5 py-2.5 text-[#FFFFFF] shadow-xs transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
        >
          {isSubmitting && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
          <span className="text-[14px] leading-[20px] font-semibold">
            {isSubmitting ? "Creating account..." : "Create Account"}
          </span>
        </button>
      </form>
    </AuthCardShell>
  );
}











