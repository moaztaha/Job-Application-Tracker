"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, LoaderCircle, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { getJobOperationErrorMessage } from "@/src/lib/utils/notification-messages";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { useDeleteJob } from "@/src/features/jobs/hooks/use-job-mutations";

export function DeleteJobConfirmationDialog({
  jobId,
  jobTitle,
}: {
  jobId: string;
  jobTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const deleteJob = useDeleteJob();
  const isDeleting = deleteJob.isPending;

  function handleOpenChange(nextOpen: boolean) {
    if (!isDeleting) {
      setOpen(nextOpen);
    }
  }

  async function handleDelete() {
    try {
      await deleteJob.mutateAsync(jobId);
      toast.success("Job deleted successfully.");
      setOpen(false);
      router.replace("/board");
      router.refresh();
    } catch (error) {
      toast.error(getJobOperationErrorMessage(error, "delete"), { id: `job-delete-error-${jobId}` });
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          disabled={isDeleting}
          className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-800 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Delete
        </button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-[26rem] rounded-[16px] border border-[#E2E8F0] bg-white p-6 shadow-2xl">
        <header className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <DialogTitle className="pr-6 text-base font-semibold text-[#111827]">
              Delete this application?
            </DialogTitle>
            <DialogDescription className="mt-2 text-sm leading-5 text-[#64748B]">
              <span className="font-medium text-[#334155]">{jobTitle}</span> and
              its resume will be permanently removed.
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <button
              type="button"
              disabled={isDeleting}
              aria-label="Close confirmation"
              className="-mr-2 -mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#64748B] hover:bg-[#F8F9FF] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </DialogClose>
        </header>

        <footer className="mt-5 flex justify-end gap-3">
          <DialogClose asChild>
            <button
              type="button"
              disabled={isDeleting}
              className="rounded-[8px] border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#111827] hover:bg-[#F8F9FF] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              Cancel
            </button>
          </DialogClose>
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => void handleDelete()}
            className="inline-flex min-w-[130px] items-center justify-center gap-2 rounded-[8px] bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            {isDeleting ? (
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            )}
            {isDeleting ? "Deleting..." : "Delete Job"}
          </button>
        </footer>
      </DialogContent>
    </Dialog>
  );
}




