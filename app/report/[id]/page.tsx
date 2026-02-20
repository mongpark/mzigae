import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import Header from "@/components/Header";
import ReportChart from "@/components/ReportChart";
import AxisChart from "@/components/AxisChart";
import ProLockCard from "@/components/ProLockCard";
import PropertyCompareSection from "@/components/PropertyCompareSection";
import MarketBaselineCard from "@/components/MarketBaselineCard";
import MarketLevelBadge from "@/components/MarketLevelBadge";
import ExportPdfButton from "@/components/ExportPdfButton";

// TODO: Replace jsPDF with server-side HTML-to-PDF using Puppeteer or Playwright.
// Reason: Accurate layout, full CSS support, better for Pro reports, required for production scale.

const IS_PRO = false;

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: report, error } = await supabase
    .from("reports")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error || !report) {
    notFound();
  }

  const strengths = (report.strengths as string[] | null) ?? [];
  const risks = (report.risks as string[] | null) ?? [];
  const rawAxis = (report.axis as Record<string, number> | null) ?? {};
  const axis = {
    value: typeof rawAxis.value === "number" ? rawAxis.value : 0,
    risk: typeof rawAxis.risk === "number" ? rawAxis.risk : 0,
    stability: typeof rawAxis.stability === "number" ? rawAxis.stability : 0,
    growth: typeof rawAxis.growth === "number" ? rawAxis.growth : 0,
    liquidity: typeof rawAxis.liquidity === "number" ? rawAxis.liquidity : 0,
  };

  const chartData = [
    { name: "Score", value: report.score },
    {
      name: "Risk",
      value:
        report.risk === "Low" ? 25 : report.risk === "Medium" ? 50 : 75,
    },
    {
      name: "Opportunity",
      value:
        report.opportunity === "Strong"
          ? 80
          : report.opportunity === "Consider"
            ? 50
            : 25,
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      <Header />
      <main className="mx-auto max-w-2xl px-6 py-12">
        <Link
          href="/dashboard"
          className="mb-6 inline-block text-sm text-zinc-600 hover:text-zinc-900"
        >
          ← Back to Dashboard
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold text-zinc-900">Market Analysis Report</h1>
          <MarketLevelBadge />
          <ExportPdfButton reportId={id} isPro={IS_PRO} />
        </div>

        {/* Section 1 — Market Overview */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-zinc-900">Market Overview</h2>
          <p className="mt-1 text-sm text-zinc-600">
            This section summarizes overall market conditions from your uploaded transactions.
          </p>
          <div className="mt-6 space-y-6">
            {/* Score / Risk / Opportunity */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6">
            <p className="text-sm font-medium text-zinc-500">Investment Score</p>
            <p className="text-4xl font-bold text-zinc-900">{report.score}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              <p className="text-sm font-medium text-zinc-500">Risk Level</p>
              <p className="text-lg font-semibold text-zinc-900">
                {report.risk}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-4">
              <p className="text-sm font-medium text-zinc-500">Opportunity</p>
              <p className="text-lg font-semibold text-zinc-900">
                {report.opportunity}
              </p>
            </div>
          </div>

          {/* 2) What This Means - always */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6">
            <p className="text-sm font-medium text-zinc-500">
              What This Means
            </p>
            <p className="mt-2 text-zinc-700">{report.summary}</p>
          </div>

          {/* 3) Strengths - Pro-lock */}
          <ProLockCard title="Strengths" isPro={IS_PRO}>
            <ul className="list-inside list-disc space-y-1 text-zinc-700">
              {strengths.length > 0 ? (
                strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))
              ) : (
                <li className="text-zinc-500">No significant strengths identified.</li>
              )}
            </ul>
          </ProLockCard>

          {/* 4) Risk Drivers - Pro-lock */}
          <ProLockCard title="Risk Drivers" isPro={IS_PRO}>
            <ul className="list-inside list-disc space-y-1 text-zinc-700">
              {risks.length > 0 ? (
                risks.map((r, i) => <li key={i}>{r}</li>)
              ) : (
                <li className="text-zinc-500">No significant risk drivers identified.</li>
              )}
            </ul>
          </ProLockCard>

          {/* 5) 5-Axis chart - Pro-lock */}
          <ProLockCard title="5-Axis Breakdown" isPro={IS_PRO}>
            <AxisChart axis={axis} />
          </ProLockCard>

          {/* Market Baseline */}
          {report.avg_price != null &&
          report.avg_price > 0 &&
          report.price_std != null && (
            <MarketBaselineCard
              avgPrice={Number(report.avg_price)}
              priceStd={Number(report.price_std)}
              avgPpm={report.avg_ppm != null ? Number(report.avg_ppm) : undefined}
              ppmStd={report.ppm_std != null ? Number(report.ppm_std) : undefined}
            />
          )}

          {/* Overview chart */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6">
            <p className="mb-4 text-sm font-medium text-zinc-500">
              Overview Chart
            </p>
            <ReportChart data={chartData} />
          </div>
          </div>
        </section>

        {/* Section 2 — Property Comparison */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-zinc-900">Property Comparison</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Evaluate specific properties against the market baseline.
          </p>
          {report.avg_price != null &&
          report.avg_price > 0 &&
          report.price_std != null ? (
            <div className="mt-6">
              <PropertyCompareSection
                marketAvgPrice={Number(report.avg_price)}
                marketStdPrice={Number(report.price_std)}
                marketAvgPpm={report.avg_ppm != null ? Number(report.avg_ppm) : undefined}
                marketPpmStd={report.ppm_std != null ? Number(report.ppm_std) : undefined}
              />
            </div>
          ) : (
            <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-6">
              <p className="text-sm font-medium text-zinc-700">
                Baseline is required for comparison.
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                Property comparison needs market statistics from your uploaded data.
              </p>
              <Link
                href="/upload"
                className="mt-4 inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Re-upload CSV
              </Link>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
