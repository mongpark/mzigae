-- Usage events table for early user behavior tracking
CREATE TABLE IF NOT EXISTS public.usage_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('signup', 'upload_start', 'upload_complete', 'report_created')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for querying by user and time
CREATE INDEX IF NOT EXISTS idx_usage_events_user_created
  ON public.usage_events (user_id, created_at DESC);

ALTER TABLE public.usage_events ENABLE ROW LEVEL SECURITY;

-- Users can insert their own events (for server action)
CREATE POLICY "usage_events_insert_own"
  ON public.usage_events
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Users can read their own events (optional, for future dashboards)
CREATE POLICY "usage_events_select_own"
  ON public.usage_events
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Trigger: log signup when new user is created in auth.users
CREATE OR REPLACE FUNCTION public.log_signup_event()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.usage_events (user_id, event_type)
  VALUES (NEW.id, 'signup');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.log_signup_event();
