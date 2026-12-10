import "server-only";

import { ZodError } from "zod";
import { jobIdSchema } from "@/src/features/jobs/schemas/job.schema";
import { getResumeSignedUrl, uploadResume } from "@/src/features/jobs/services/resumes.service";
import { validateResumeFile } from "@/src/features/jobs/utils/resume-file";
import { UnauthenticatedError } from "@/src/lib/auth/require-current-user";

type RouteContext = { params: Promise<{ id: string }> };

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

function errorResponse(error: unknown) {
  if (error instanceof UnauthenticatedError) {
    return jsonResponse({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." } }, 401);
  }
  if (error instanceof ZodError) {
    return jsonResponse({ error: { code: "VALIDATION_ERROR", message: "The request contains invalid values." } }, 400);
  }
  console.error("Resume upload API Error:", error);
  return jsonResponse({ error: { code: "UPLOAD_FAILED", message: "The resume could not be uploaded." } }, 500);
}

export async function POST(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const parsedId = jobIdSchema.safeParse(id);
  if (!parsedId.success) {
    return errorResponse(parsedId.error);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ error: { code: "INVALID_FORM_DATA", message: "Choose a PDF resume to upload." } }, 400);
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return jsonResponse({ error: { code: "MISSING_FILE", message: "Choose a PDF resume to upload." } }, 400);
  }
  const fileError = validateResumeFile(file);
  if (fileError) {
    return jsonResponse({ error: { code: "INVALID_FILE", message: fileError } }, 400);
  }

  try {
    const result = await uploadResume(parsedId.data, file);
    return jsonResponse({ data: result }, 201);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function GET(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const parsedId = jobIdSchema.safeParse(id);
  if (!parsedId.success) return errorResponse(parsedId.error);

  const download = new URL(request.url).searchParams.get("download") === "true";
  try {
    const url = await getResumeSignedUrl(parsedId.data, download);
    return jsonResponse({ data: { url } }, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
