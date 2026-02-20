-- Market baseline for property compare
ALTER TABLE public.reports
  ADD COLUMN IF NOT EXISTS avg_price numeric DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS price_std numeric DEFAULT NULL;
