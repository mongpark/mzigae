# MZIGAE

Turn Property Data Into Investment Decisions.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase (Auth + Database + Storage)
- PapaParse (CSV parsing)
- Recharts (charts)

## Setup

1. **Clone and install**
   ```bash
   cd mzigae
   npm install
   ```

2. **Supabase**
   - Create a project at [supabase.com](https://supabase.com)
   - Run the migration in `supabase/migrations/001_reports.sql` via Supabase SQL Editor
   - Enable Email auth in Authentication > Providers
   - Create Storage bucket `uploads` (public) if not created by migration

3. **Environment**
   ```bash
   cp .env.example .env.local
   ```
   Add your Supabase URL and anon key to `.env.local`.

4. **Run**
   ```bash
   npm run dev
   ```

## User Flow

1. Landing → Start Free → Login
2. Sign up (first time) or Sign in
3. Dashboard → Upload CSV
4. Upload CSV (required columns: price, rent, date)
5. Report page with score, risk, opportunity, chart

## CSV Format

Required columns (case-insensitive):

- `price` - Property price
- `rent` - Monthly rent
- `date` - Date string

## Deploy (Vercel)

1. Push to GitHub
2. Import in Vercel
3. Add env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
