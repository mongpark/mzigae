"use server";

import { createServerSupabaseClient } from "@/lib/supabase-server";
import { getFreeLimit } from "@/lib/planLimit";
import { logUsageEvent } from "@/app/actions/logUsageEvent";

export type CreateReportResult =
  | { success: true; reportId: string }
  | { success: false; error: string };

export async function createReport(
  result: {
    score: number;
    risk: string;
    opportunity: string;
    summary: string;
    strengths: string[];
    risks: string[];
    axis: { value: number; risk: number; stability: number; growth: number; liquidity: number };
    avgPrice?: number;
    priceStd?: number;
    avgArea?: number;
    avgPpm?: number;
    ppmStd?: number;
  },
  fileUrl: string
): Promise<CreateReportResult> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Not authenticated." };
  }

  // Free plan limit: 3 reports/month
  const startOfMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  ).toISOString();

  const { count, error: countError } = await supabase
    .from("reports")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("created_at", startOfMonth);

  if (countError) {
    return { success: false, error: "Could not verify usage limit." };
  }

  const limit = getFreeLimit();
  if ((count ?? 0) >= limit) {
    return {
      success: false,
      error: `Free plan allows ${limit} reports/month. Pro (unlimited reports) is coming soon.`,
    };
  }

  const { data: report, error: insertError } = await supabase
    .from("reports")
    .insert({
      user_id: user.id,
      file_url: fileUrl,
      score: result.score,
      risk: result.risk,
      opportunity: result.opportunity,
      summary: result.summary,
      strengths: result.strengths,
      risks: result.risks,
      axis: result.axis,
      avg_price: result.avgPrice ?? null,
      price_std: result.priceStd ?? null,
      avg_area: result.avgArea ?? null,
      avg_ppm: result.avgPpm ?? null,
      ppm_std: result.ppmStd ?? null,
    })
    .select("id")
    .single();

  if (insertError) {
    return { success: false, error: insertError.message };
  }

  await logUsageEvent("report_created");

  return { success: true, reportId: report.id };
}
