export const RESUME_FILE_MAX_BYTES = 5 * 1024 * 1024;

export function validateResumeFile(file: File): string | null {
  if (!file.name.toLowerCase().endsWith(".pdf") || file.type !== "application/pdf") {
    return "Choose a PDF file.";
  }
  if (file.size > RESUME_FILE_MAX_BYTES) {
    return "The PDF must be 5 MB or smaller.";
  }
  return null;
}

export function resumeFileName(path: string): string {
  const name = path.split("/").at(-1) ?? "Resume.pdf";
  return name.replace(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}-/i, "");
}
