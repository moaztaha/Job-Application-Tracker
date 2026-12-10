"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { signOut } from "@/src/features/auth/services/auth.service";
import { toast } from "sonner";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isPending, setIsPending] = useState(false);


  async function logout() {

    setIsPending(true);

    try {
      const { error: signOutError } = await signOut();
      if (signOutError) {
        throw signOutError;
      }

      toast.success("Signed out successfully.");
      queryClient.clear();
      router.replace("/");
      router.refresh();
      return true;
    } catch {
      toast.error("Unable to log out right now. Please try again.", { id: "auth-logout-error" });
      return false;
    } finally {
      setIsPending(false);
    }
  }

  return { logout, isPending };
}




