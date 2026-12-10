import type { Metadata } from "next";
import { BoardView } from "@/src/features/board/components/board-view";

export const metadata: Metadata = {
  title: "Kanban Board — CareerFlow",
  description: "Track active job applications across every stage of your search.",
};

export default function BoardPage() {
  return <BoardView />;
}
