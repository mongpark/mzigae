-- Fix: Create public.reports if missing + force schema cache refresh
-- Run this in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  file_url text DEFAULT '',
  score int NOT NULL DEFAULT 0,
  risk text NOT NULL DEFAULT 'Medium',
  opportunity text NOT NULL DEFAULT 'Consider',
  summary text DEFAULT '',
  strengths text[] NOT NULL DEFAULT '{}',
  risks text[] NOT NULL DEFAULT '{}',
  axis jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Add columns if table existed from older migration
ALTER TABLE public.reports ADD COLUMN IF NOT EXISTS strengths text[] NOT NULL DEFAULT '{}';
ALTER TABLE public.reports ADD COLUMN IF NOT EXISTS risks text[] NOT NULL DEFAULT '{}';
ALTER TABLE public.reports ADD COLUMN IF NOT EXISTS axis jsonb NOT NULL DEFAULT '{}'::jsonb;

-- Force schema cache refresh
COMMENT ON TABLE public.reports IS 'reports table for MZIGAE';
