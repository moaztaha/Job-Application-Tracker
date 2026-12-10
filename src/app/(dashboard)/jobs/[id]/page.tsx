import type { Metadata } from "next";
import { Suspense } from "react";
import { JobDetailsView } from "@/src/features/jobs/components/job-details-view";
import { JobDetailsSkeleton } from "@/src/features/jobs/components/job-details-skeleton";

export const metadata: Metadata = {
  title: "Job Details — CareerFlow",
  description: "Review and update a job application.",
};

type JobDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default function JobDetailsPage({ params }: JobDetailsPageProps) {
  return (
    <Suspense fallback={<JobDetailsSkeleton />}>
      <JobDetailsContent params={params} />
    </Suspense>
  );
}

async function JobDetailsContent({ params }: JobDetailsPageProps) {
  const { id } = await params;

  return <JobDetailsView jobId={id} />;
}
