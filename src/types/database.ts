export const JOB_STATUSES = [
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
] as const;

export type JobStatus = (typeof JOB_STATUSES)[number];

export const EMPLOYMENT_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Freelance",
] as const;

export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number];

export type JobRow = {
  id: string;
  user_id: string;
  job_title: string;
  company: string;
  job_url: string | null;
  location: string | null;
  employment_type: EmploymentType | null;
  status: JobStatus;
  applied_date: string;
  description: string | null;
  resume_path: string | null;
  created_at: string;
  updated_at: string;
};

export type JobInsert = {
  id?: string;
  user_id: string;
  job_title: string;
  company: string;
  job_url?: string | null;
  location?: string | null;
  employment_type?: EmploymentType | null;
  status?: JobStatus;
  applied_date?: string;
  description?: string | null;
  resume_path?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type JobUpdate = Partial<Omit<JobInsert, "id" | "user_id">>;

export type Database = {
  public: {
    Tables: {
      jobs: {
        Row: JobRow;
        Insert: JobInsert;
        Update: JobUpdate;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
