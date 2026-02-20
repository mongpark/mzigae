"use server";

import { createServerSupabaseClient } from "@/lib/supabase-server";

const VALID_EVENTS = [
  "signup",
  "upload_start",
  "upload_complete",
  "report_created",
] as const;

export type UsageEventType = (typeof VALID_EVENTS)[number];

export async function logUsageEvent(
  eventType: UsageEventType
): Promise<{ ok: boolean }> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false };
  }

  const { error } = await supabase.from("usage_events").insert({
    user_id: user.id,
    event_type: eventType,
  });

  if (error) {
    return { ok: false };
  }

  return { ok: true };
}
