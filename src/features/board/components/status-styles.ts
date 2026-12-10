import type { JobStatus } from "@/src/types/database";

export type BoardStatusStyle = {
  dotClassName: string;
  countBadgeClassName: string;
  pillClassName: string;
  avatarClassName: string;
};

export const BOARD_STATUSES: readonly JobStatus[] = [
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

export const BOARD_STATUS_STYLES: Record<JobStatus, BoardStatusStyle> = {
  Applied: {
    dotClassName: "bg-[#4F46E5]",
    countBadgeClassName: "bg-[#EEF2FF] text-[#4338CA]",
    pillClassName: "bg-[#EEF2FF] text-[#4338CA]",
    avatarClassName: "bg-[#EEF2FF] text-[#4F46E5]",
  },
  Interview: {
    dotClassName: "bg-[#F59E0B]",
    countBadgeClassName: "bg-[#FEF3C7] text-[#92400E]",
    pillClassName: "bg-[#FEF3C7] text-[#92400E]",
    avatarClassName: "bg-[#EEF2FF] text-[#4F46E5]",
  },
  Offer: {
    dotClassName: "bg-[#22C55E]",
    countBadgeClassName: "bg-[#DCFCE7] text-[#166534]",
    pillClassName: "bg-[#DCFCE7] text-[#166534]",
    avatarClassName: "bg-[#DCFCE7] text-[#166534]",
  },
  Rejected: {
    dotClassName: "bg-[#EF4444]",
    countBadgeClassName: "bg-[#FEE2E2] text-[#991B1B]",
    pillClassName: "bg-[#FEE2E2] text-[#991B1B]",
    avatarClassName: "bg-[#F1F5F9] text-[#475569]",
  },
};
