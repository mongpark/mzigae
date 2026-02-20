import Link from "next/link";

export default function SamplePage() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white px-6 py-4">
        <Link
          href="/"
          className="text-sm text-zinc-600 hover:text-zinc-900"
        >
          ← Back to Home
        </Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="text-2xl font-bold text-zinc-900">
          Sample Market Analysis Report
        </h1>
        <p className="mt-1 text-zinc-600">
          This is a preview of what you get after uploading your data.
        </p>

        {/* Sample Market Analysis Report card */}
        <div className="mt-8 space-y-6">
          <div className="rounded-lg border border-zinc-200 bg-white p-6">
            <p className="text-sm font-medium text-zinc-500">Investment Score</p>
            <p className="text-4xl font-bold text-zinc-900">35</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              <p className="text-sm font-medium text-zinc-500">Risk Level</p>
              <p className="text-lg font-semibold text-amber-600">High</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              <p className="text-sm font-medium text-zinc-500">Opportunity</p>
              <p className="text-lg font-semibold text-amber-600">Caution</p>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-6">
            <p className="text-sm font-medium text-zinc-500">What This Means</p>
            <p className="mt-2 text-zinc-700">
              Market shows elevated risk. Consider waiting for clearer signals or
              negotiate with stronger due diligence.
            </p>
          </div>
        </div>

        {/* Sample Compare table */}
        <div className="mt-10 rounded-lg border border-zinc-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-zinc-900">
            Property Compare (sample)
          </h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-zinc-200">
                  <th className="py-2 text-left font-medium text-zinc-700">
                    Property
                  </th>
                  <th className="py-2 text-left font-medium text-zinc-700">
                    Score
                  </th>
                  <th className="py-2 text-left font-medium text-zinc-700">
                    Verdict
                  </th>
                  <th className="py-2 text-left font-medium text-zinc-700">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-100">
                  <td className="py-2">Property A</td>
                  <td className="py-2">72</td>
                  <td className="py-2">Good value</td>
                  <td className="py-2 text-zinc-600">
                    8.2% below market avg (2.1억 vs 2.3억)
                  </td>
                </tr>
                <tr className="border-b border-zinc-100">
                  <td className="py-2">Property B</td>
                  <td className="py-2">45</td>
                  <td className="py-2">Fair</td>
                  <td className="py-2 text-zinc-600">
                    2.1% above market avg (2.35억 vs 2.3억)
                  </td>
                </tr>
                <tr className="border-b border-zinc-100">
                  <td className="py-2">Property C</td>
                  <td className="py-2">28</td>
                  <td className="py-2">Overpriced</td>
                  <td className="py-2 text-zinc-600">
                    15.3% above market avg (2.65억 vs 2.3억)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/login"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-zinc-900 px-8 text-base font-medium text-white transition hover:bg-zinc-800"
          >
            Start Free
          </Link>
        </div>
      </main>
    </div>
  );
}
