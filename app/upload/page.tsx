"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { parseCSV } from "@/lib/csvParser";
import { analyzePropertyData } from "@/lib/analysisEngine";
import { createReport } from "@/app/actions/createReport";
import { logUsageEvent } from "@/app/actions/logUsageEvent";
import Header from "@/components/Header";
import Link from "next/link";

export default function UploadPage() {
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const processFile = useCallback(
    async (file: File) => {
      if (!file.name.endsWith(".csv")) {
        setError("Please upload a CSV file only.");
        return;
      }

      setLoading(true);
      setError(null);

      await logUsageEvent("upload_start");

      try {
        const data = await parseCSV(file);
        if (data.length === 0) {
          setError("No valid rows found. Ensure columns: price, rent, date (or MOLIT format)");
          setLoading(false);
          return;
        }

        const result = analyzePropertyData(data);
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          router.push("/login");
          return;
        }

        const fileName = `${user.id}/${Date.now()}-${file.name}`;
        const { error: uploadError } = await supabase.storage
          .from("uploads")
          .upload(fileName, file, { upsert: false });

        const fileUrl = uploadError
          ? ""
          : (await supabase.storage.from("uploads").getPublicUrl(fileName)).data
              .publicUrl;

        if (!uploadError) {
          await logUsageEvent("upload_complete");
        }

        const createResult = await createReport(
          {
            score: result.score,
            risk: result.risk,
            opportunity: result.opportunity,
            summary: result.summary,
            strengths: result.strengths,
            risks: result.risks,
            axis: result.axis,
            avgPrice: result.metrics.avgPrice,
            priceStd: result.metrics.priceVolatility,
            avgArea: result.metrics.avgArea,
            avgPpm: result.metrics.avgPpm,
            ppmStd: result.metrics.ppmStd,
          },
          fileUrl
        );

        if (!createResult.success) {
          setError(createResult.error);
          setLoading(false);
          return;
        }

        router.push(`/report/${createResult.reportId}`);
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload failed");
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave() {
    setDragActive(false);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }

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
        <h1 className="text-2xl font-bold text-zinc-900">Upload CSV</h1>
        <p className="mt-2 text-zinc-600">
          Required columns: <code className="rounded bg-zinc-200 px-1">price</code>,{" "}
          <code className="rounded bg-zinc-200 px-1">rent</code>,{" "}
          <code className="rounded bg-zinc-200 px-1">date</code>
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Supports MOLIT real transaction CSV. For rental yield metrics, upload rent data or use Pro estimate later.
        </p>

        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`mt-8 rounded-lg border-2 border-dashed p-12 text-center transition-colors ${
            dragActive
              ? "border-zinc-400 bg-zinc-100"
              : "border-zinc-300 bg-white"
          }`}
        >
          <input
            type="file"
            accept=".csv"
            onChange={handleChange}
            disabled={loading}
            className="hidden"
            id="file-input"
          />
          <label
            htmlFor="file-input"
            className="cursor-pointer text-zinc-600 hover:text-zinc-900"
          >
            {loading ? (
              <span className="font-medium">Processing...</span>
            ) : (
              <>
                <span className="font-medium">Drop CSV here</span> or click to
                browse
              </>
            )}
          </label>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-600">{error}</p>
        )}
      </main>
    </div>
  );
}
