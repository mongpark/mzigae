-- Per-sqm (price per m²) baseline for accurate PPM comparison
ALTER TABLE public.reports
  ADD COLUMN IF NOT EXISTS avg_ppm numeric DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS ppm_std numeric DEFAULT NULL;
