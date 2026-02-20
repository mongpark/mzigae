import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import Header from "@/components/Header";
import UploadButton from "@/components/UploadButton";
import ReportCard from "@/components/ReportCard";
import UsageBanner from "@/components/UsageBanner";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: reports } = await supabase
    .from("reports")
    .select("id, score, risk, opportunity, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  return (
    <div className="min-h-screen bg-zinc-50">
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-12">
        <UsageBanner />
        <div className="mb-8">
          <UploadButton />
        </div>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900">
          Recent Reports
        </h2>
        {reports && reports.length > 0 ? (
          <div className="space-y-3">
            {reports.map((r) => (
              <ReportCard
                key={r.id}
                id={r.id}
                score={r.score}
                risk={r.risk}
                opportunity={r.opportunity}
                createdAt={new Date(r.created_at).toLocaleDateString()}
              />
            ))}
          </div>
        ) : (
          <p className="text-zinc-500">No reports yet. Upload a CSV to get started.</p>
        )}
      </main>
    </div>
  );
}
