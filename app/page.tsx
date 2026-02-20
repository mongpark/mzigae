import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* SECTION 1 — Hero */}
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20">
        <main className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            Understand the market. Decide with confidence.
          </h1>
          <p className="mt-6 text-lg text-zinc-600 sm:text-xl">
            Upload transaction data to analyze market risk and compare property
            decisions using real market signals.
          </p>
          <p className="mt-3 text-sm text-zinc-500">
            For homebuyers, investors, and analysts who want fast market clarity.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/login"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-zinc-900 px-8 text-base font-medium text-white transition hover:bg-zinc-800"
            >
              Start Free
            </Link>
            <Link
              href="/sample"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-zinc-300 bg-white px-8 text-base font-medium text-zinc-700 transition hover:bg-zinc-50"
            >
              View sample report
            </Link>
          </div>
          <p className="mt-6 text-xs text-zinc-400">
            Not financial advice. We summarize your data to support decisions.
          </p>
        </main>
      </section>

      {/* SECTION 2 — How it works */}
      <section className="border-t border-zinc-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-14 text-center text-2xl font-semibold text-zinc-900 sm:text-3xl">
            How it works
          </h2>
          <p className="mb-8 text-center text-xs text-zinc-500">
            Supports MOLIT real transaction CSV + custom transaction CSV.
          </p>
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-6 text-center">
              <div className="mb-3 text-2xl font-semibold text-zinc-900">
                1. Upload data
              </div>
              <p className="text-zinc-600">
                Upload transaction CSV (MOLIT or custom data)
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-6 text-center">
              <div className="mb-3 text-2xl font-semibold text-zinc-900">
                2. Market analysis
              </div>
              <p className="text-zinc-600">
                Get Market Score, Risk Level, and Trend
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-6 text-center">
              <div className="mb-3 text-2xl font-semibold text-zinc-900">
                3. Property compare
              </div>
              <p className="text-zinc-600">
                Evaluate up to 3 properties against market baseline
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Why MZIGAE */}
      <section className="border-t border-zinc-200 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-10 text-2xl font-semibold text-zinc-900 sm:text-3xl">
            Why MZIGAE
          </h2>
          <ul className="space-y-4 text-left sm:mx-auto sm:max-w-md">
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-zinc-900" />
              <span className="text-zinc-700">Avoid overpaying</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-zinc-900" />
              <span className="text-zinc-700">Detect unstable markets</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-zinc-900" />
              <span className="text-zinc-700">Make data-driven decisions</span>
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 4 — Example result */}
      <section className="border-t border-zinc-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-10 text-2xl font-semibold text-zinc-900 sm:text-3xl">
            Example result
          </h2>
          <div className="mx-auto max-w-sm rounded-xl border border-zinc-200 bg-zinc-50/50 p-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-zinc-600">Market Score</span>
                <span className="font-semibold text-zinc-900">35</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">Risk</span>
                <span className="font-semibold text-amber-600">High</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-600">Opportunity</span>
                <span className="font-semibold text-amber-600">Caution</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — Pricing */}
      <section className="border-t border-zinc-200 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-14 text-center text-2xl font-semibold text-zinc-900 sm:text-3xl">
            Pricing
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <h3 className="mb-4 text-xl font-semibold text-zinc-900">Free</h3>
              <ul className="space-y-2 text-zinc-600">
                <li>• 3 reports/month</li>
                <li>• Market analysis</li>
                <li>• Property compare</li>
              </ul>
            </div>
            <div className="rounded-xl border-2 border-zinc-900 bg-zinc-50/50 p-6">
              <h3 className="mb-1 text-xl font-semibold text-zinc-900">
                Pro (Coming soon)
              </h3>
              <p className="mb-4 text-sm text-zinc-500">$19/month (coming soon)</p>
              <ul className="space-y-2 text-zinc-600">
                <li>• Unlimited reports</li>
                <li>• PDF export</li>
              </ul>
              <p className="mt-4 text-xs text-zinc-500">
                Export & share PDF reports for clients, teams, and recordkeeping.
              </p>
              <p className="mt-3 text-xs text-zinc-600">
                Join early access to be notified when Pro launches.
              </p>
              <a
                href="mailto:support@mzigae.com?subject=MZIGAE%20Pro%20Early%20Access"
                className="mt-2 inline-block text-xs font-medium text-zinc-700 underline hover:text-zinc-900"
              >
                Request early access
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — Final CTA */}
      <section className="border-t border-zinc-200 bg-zinc-900 px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xl font-medium text-white sm:text-2xl">
            Start your first analysis in seconds.
          </p>
          <Link
            href="/login"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-white px-8 text-base font-medium text-zinc-900 transition hover:bg-zinc-100"
          >
            Start Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-6 text-sm text-zinc-500">
          <Link href="#" className="hover:text-zinc-900">
            Privacy
          </Link>
          <Link href="#" className="hover:text-zinc-900">
            Terms
          </Link>
          <Link href="#" className="hover:text-zinc-900">
            Contact
          </Link>
        </div>
      </footer>
    </div>
  );
}
