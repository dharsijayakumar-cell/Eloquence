CREATE TABLE public.learner_records (
 user_id uuid PRIMARY KEY,
 state jsonb NOT NULL DEFAULT '{}'::jsonb,
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.learner_records TO authenticated;
GRANT ALL ON public.learner_records TO service_role;
ALTER TABLE public.learner_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY learner_read ON public.learner_records FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY learner_create ON public.learner_records FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY learner_update ON public.learner_records FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);