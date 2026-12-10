import type { Metadata } from "next";
import { SignupView } from "@/src/features/auth/components/signup-view";

export const metadata: Metadata = {
  title: "Create Account — CareerFlow",
  description: "Start organizing your job search in under a minute.",
};

export default function SignupPage() {
  return <SignupView />;
}
