import type { Metadata } from "next";
import { LoginView } from "@/src/features/auth/components/login-view";

export const metadata: Metadata = {
  title: "Sign In — CareerFlow",
  description: "Sign in to continue tracking your job applications.",
};

export default function LoginPage() {
  return <LoginView />;
}
