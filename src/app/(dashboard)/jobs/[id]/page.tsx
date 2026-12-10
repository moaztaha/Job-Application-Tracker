import type { Metadata } from "next";
import { JobDetailsView } from "@/src/features/jobs/components/job-details-view";

export const metadata: Metadata = {
  title: "Job Details — CareerFlow",
  description: "Review and update a job application.",
};

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <JobDetailsView jobId={id} />;
}
