# RLS Security Setup

## Run Order (Supabase SQL Editor)

1. **002_rls_strict.sql** – reports table RLS
2. **003_storage_rls.sql** – storage bucket RLS (optional, if using uploads)

## Verification Checklist

### User A cannot access User B's report
- User A: create report, note the report ID
- User B: log in, navigate to `/report/{User_A_report_id}`
- **Expected:** 404 (notFound) or empty/denied

### Dashboard shows only own reports
- User A: create 2 reports
- User B: create 1 report
- User A dashboard: should see only 2 reports
- User B dashboard: should see only 1 report

### App-side guardrails (already implemented)
- Upload: `user_id` is always set from `supabase.auth.getUser().user.id`
- Dashboard: filters by `user_id`
- Report page: filters by `user_id` + RLS blocks cross-user access

## Important
- Use **anon** key only (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
- Do **NOT** use `service_role` key on client
