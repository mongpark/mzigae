import { getMonthlyReportCount } from "@/app/actions/getReportCount";

export default async function UsageBanner() {
  const { count, limit } = await getMonthlyReportCount();
  const atLimit = count >= limit;

  return (
    <div className="mb-6 rounded-lg border border-zinc-200 bg-amber-50 px-4 py-3 text-sm text-zinc-700">
      <p>Used {count}/{limit} reports this month.</p>
      {atLimit && (
        <p className="mt-2 text-xs">
          Pro features launching soon — unlimited reports and PDF export.{" "}
          <a
            href="mailto:support@mzigae.com?subject=MZIGAE%20Pro%20Early%20Access"
            className="font-medium underline hover:text-zinc-900"
          >
            Request early access
          </a>
        </p>
      )}
    </div>
  );
}
