import { z } from "zod";
import { EMPLOYMENT_TYPES, JOB_STATUSES } from "@/src/types/database";

const optionalText = z.string().trim().nullable().optional();

const optionalUrl = z.preprocess(
  (value) =>
    typeof value === "string" && value.trim() === "" ? null : value,
  z.url().nullable().optional(),
);

export const jobIdSchema = z.uuid();

export const jobsQuerySchema = z
  .object({
    status: z.enum(JOB_STATUSES).optional(),
    orderBy: z.enum(["applied_date", "created_at", "updated_at"]).optional(),
    ascending: z.enum(["true", "false"]).transform((value) => value === "true").optional(),
  })
  .strict();

export const jobCreateSchema = z
  .object({
    job_title: z.string().trim().min(1, "Job title is required."),
    company: z.string().trim().min(1, "Company is required."),
    job_url: optionalUrl,
    location: optionalText,
    employment_type: z.enum(EMPLOYMENT_TYPES).nullable().optional(),
    status: z.enum(JOB_STATUSES).optional(),
    applied_date: z.iso.date().optional(),
    description: optionalText,
  })
  .strict();

export const jobUpdateSchema = jobCreateSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "Provide at least one field to update.",
  });

export type JobsQueryValues = z.infer<typeof jobsQuerySchema>;
export type JobCreateValues = z.input<typeof jobCreateSchema>;
export type JobUpdateValues = z.input<typeof jobUpdateSchema>;

