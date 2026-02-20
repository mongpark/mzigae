-- Week 2: Explainability columns for drivers + axis
ALTER TABLE public.reports
  ADD COLUMN IF NOT EXISTS strengths text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS risks text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS axis jsonb NOT NULL DEFAULT '{}'::jsonb;
