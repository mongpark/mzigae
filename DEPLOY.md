# MZIGAE — Vercel Deployment Guide

## A) Prep Repo (Done)

- Git initialized in `mzigae` folder
- All code committed

## B) Push to GitHub

If not yet pushed:

```bash
cd mzigae

# Create repo on GitHub (github.com/new), then:
git remote add origin https://github.com/YOUR_USERNAME/mzigae.git
git branch -M main
git push -u origin main
```

Private repo is fine.

## C) Vercel Deploy

1. **Create project**: [vercel.com/new](https://vercel.com/new) → Import Git Repository
2. **Select** your `mzigae` GitHub repo
3. **Framework**: Next.js (auto-detected)
4. **Root Directory**: 
   - If `mzigae` is the repo root → leave empty
   - If `mzigae` is inside a monorepo (e.g. `nae-aine/mzigae`) → set `mzigae`
5. **Environment Variables** (Production + Preview):

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |

6. **Deploy** → wait for build

## D) Post-Deploy Checks

1. Visit deployed URL (e.g. `https://mzigae.vercel.app`)
2. **Public routes**:
   - `/` — landing page
   - `/sample` — sample report (no auth)
3. **Auth flow**: `/login` → sign up → sign in
4. **Full flow**: Upload CSV → create report → report page
5. **Usage logging**: Check Supabase `usage_events` table for new rows

## E) Supabase Setup (if not done)

- Run all migrations in `supabase/migrations/` via Supabase SQL Editor
- Enable Email auth (Authentication > Providers)
- Add your Vercel URL to Supabase Auth > URL Configuration > Redirect URLs (if using custom domain later)

## F) Public Paths (Already Configured)

- `/` — landing
- `/login` — login
- `/signup` — signup
- `/sample` — sample report (public)

Future: add `/privacy`, `/terms`, `/contact` to `PUBLIC_PATHS` in `lib/supabase/proxy.ts` when those pages exist.
