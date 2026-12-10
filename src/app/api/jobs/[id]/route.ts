import "server-only";

import { ZodError } from "zod";
import {
  jobIdSchema,
  type JobUpdateValues,
} from "@/src/features/jobs/schemas/job.schema";
import {
  deleteJob,
  getJobById,
  updateJob,
} from "@/src/features/jobs/services/jobs.service";
import { UnauthenticatedError } from "@/src/lib/auth/require-current-user";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
    },
  });
}

function notFoundResponse() {
  return jsonResponse(
    {
      error: {
        code: "NOT_FOUND",
        message: "Job not found.",
      },
    },
    404,
  );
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

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const parsedId = jobIdSchema.safeParse(id);

  if (!parsedId.success) {
    return errorResponse(parsedId.error);
  }

  try {
    const job = await getJobById(parsedId.data);

    if (!job) {
      return notFoundResponse();
    }

    return jsonResponse({ data: job }, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const parsedId = jobIdSchema.safeParse(id);

  if (!parsedId.success) {
    return errorResponse(parsedId.error);
  }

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
    const job = await updateJob(parsedId.data, body as JobUpdateValues);

    if (!job) {
      return notFoundResponse();
    }

    return jsonResponse({ data: job }, 200);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const parsedId = jobIdSchema.safeParse(id);

  if (!parsedId.success) {
    return errorResponse(parsedId.error);
  }

  try {
    const result = await deleteJob(parsedId.data);

    if (!result.deleted) {
      return notFoundResponse();
    }

    return jsonResponse({ data: result }, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
