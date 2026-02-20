ALTER TABLE public.reports
  ADD COLUMN IF NOT EXISTS avg_area numeric DEFAULT NULL;
