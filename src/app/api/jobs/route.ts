import "server-only";

import { ZodError } from "zod";
import {
  jobsQuerySchema,
} from "@/src/features/jobs/schemas/job.schema";
import {
  createJob,
  getJobs,
} from "@/src/features/jobs/services/jobs.service";
import { UnauthenticatedError } from "@/src/lib/auth/require-current-user";
import type { JobCreateValues } from "@/src/features/jobs/schemas/job.schema";

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}

function errorResponse(error: unknown) {
  if (error instanceof UnauthenticatedError) {
    return jsonResponse(
      {
        error: {
          code: "UNAUTHENTICATED",
          message: "Authentication is required.",
        },
      },
      401,
    );
  }

  if (error instanceof ZodError) {
    return jsonResponse(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "The request contains invalid values.",
          details: error.issues.map((issue) => ({
            path: issue.path,
            message: issue.message,
          })),
        },
      },
      400,
    );
  }

  console.error("Jobs API Error:", error);

  return jsonResponse(
    {
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred.",
      },
    },
    500,
  );
}

export async function GET(request: Request) {
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const parsedQuery = jobsQuerySchema.safeParse(params);

  if (!parsedQuery.success) {
    return errorResponse(parsedQuery.error);
  }

  try {
    const jobs = await getJobs(parsedQuery.data);
    return jsonResponse({ data: jobs }, 200);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonResponse(
      {
        error: {
          code: "INVALID_JSON",
          message: "Request body must contain valid JSON.",
        },
      },
      400,
    );
  }

  try {

    const job = await createJob(body as JobCreateValues);
    return jsonResponse({ data: job }, 201);
  } catch (error) {
    return errorResponse(error);
  }
}


