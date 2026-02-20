"use server";

import { createServerSupabaseClient } from "@/lib/supabase-server";
import { getFreeLimit } from "@/lib/planLimit";

export async function getMonthlyReportCount(): Promise<{
  count: number;
  limit: number;
}> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { count: 0, limit: getFreeLimit() };
  }

  const startOfMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  ).toISOString();

  const { count, error } = await supabase
    .from("reports")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("created_at", startOfMonth);

  if (error) {
    return { count: 0, limit: getFreeLimit() };
  }

  return { count: count ?? 0, limit: getFreeLimit() };
}
