"use client";

import { LoaderCircle, LogOut } from "lucide-react";
import { useLogout } from "@/src/features/auth/hooks/use-logout";

type LogoutButtonProps = {
  className: string;
  onLoggedOut?: () => void;
};

export function LogoutButton({ className, onLoggedOut }: LogoutButtonProps) {
  const { logout, isPending } = useLogout();

  async function handleLogout() {
    const succeeded = await logout();
    if (succeeded) {
      onLoggedOut?.();
    }
  }

  return (
    <div className="flex w-full flex-col items-start gap-1">
      <button
        type="button"
        onClick={() => void handleLogout()}
        disabled={isPending}
        className={className}
      >
        {isPending ? (
          <LoaderCircle
            className="h-[18px] w-[18px] animate-spin"
            aria-hidden="true"
          />
        ) : (
          <LogOut className="h-[18px] w-[18px] " aria-hidden="true" />
        )}
        <span>{isPending ? "Logging out..." : "Logout"}</span>
      </button>
    </div>
  );
}
