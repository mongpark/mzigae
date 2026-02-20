-- ============================================================
-- RLS Minimal Security Setup for reports table
-- Run this in Supabase SQL Editor
-- ============================================================

-- A) Enable RLS on reports table
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

-- B) Drop existing policies to avoid conflicts
DO $$
DECLARE pol record;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'reports'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.reports', pol.policyname);
  END LOOP;
END $$;

-- C) Create strict policies

-- 1) SELECT: user can read only own rows
CREATE POLICY "reports_select_own"
ON public.reports
FOR SELECT
TO authenticated
USING (user_id = auth.uid());

-- 2) INSERT: user can insert only with own user_id
CREATE POLICY "reports_insert_own"
ON public.reports
FOR INSERT
TO authenticated
WITH CHECK (user_id = auth.uid());

-- 3) UPDATE: user can update only own rows
CREATE POLICY "reports_update_own"
ON public.reports
FOR UPDATE
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- 4) DELETE: user can delete only own rows
CREATE POLICY "reports_delete_own"
ON public.reports
FOR DELETE
TO authenticated
USING (user_id = auth.uid());

-- D) Ensure created_at default
ALTER TABLE public.reports
  ALTER COLUMN created_at SET DEFAULT now();
