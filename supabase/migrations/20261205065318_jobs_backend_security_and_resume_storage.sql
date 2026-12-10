-- Jobs data ownership and private resume Storage.
-- The existing table, status check, user foreign key, updated_at function and trigger
-- were inspected before applying this migration.

ALTER TABLE public.jobs
  ADD CONSTRAINT jobs_employment_type_check
  CHECK (
    employment_type IS NULL OR employment_type IN (
      'Full-time',
      'Part-time',
      'Contract',
      'Internship',
      'Freelance'
    )
  );

CREATE INDEX jobs_user_status_applied_date_idx
  ON public.jobs (user_id, status, applied_date DESC);

CREATE INDEX jobs_user_applied_date_idx
  ON public.jobs (user_id, applied_date DESC);

ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY jobs_select_own
  ON public.jobs FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY jobs_insert_own
  ON public.jobs FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY jobs_update_own
  ON public.jobs FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY jobs_delete_own
  ON public.jobs FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) = user_id);

INSERT INTO storage.buckets (id, name, public)
VALUES ('job-resumes', 'job-resumes', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY job_resumes_select_own
  ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'job-resumes'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

CREATE POLICY job_resumes_insert_own
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'job-resumes'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

CREATE POLICY job_resumes_update_own
  ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'job-resumes'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  )
  WITH CHECK (
    bucket_id = 'job-resumes'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

CREATE POLICY job_resumes_delete_own
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'job-resumes'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );
