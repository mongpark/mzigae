"use client";

import { useState } from "react";
import ProComingSoonModal from "./ProComingSoonModal";

interface ExportPdfButtonProps {
  reportId: string;
  isPro: boolean;
}

export default function ExportPdfButton({ reportId, isPro }: ExportPdfButtonProps) {
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  async function handleClick() {
    if (!isPro) {
      setModalOpen(true);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/report/${reportId}/pdf`);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.error ?? "Export failed");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mzigae-report-${reportId}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert("Export failed");
    } finally {
      setLoading(false);
    }
  }

  if (!isPro) {
    return (
      <>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex flex-col items-start rounded-md border border-zinc-300 bg-zinc-100 px-3 py-2 text-left hover:bg-zinc-200"
        >
          <span className="text-sm font-medium text-zinc-700">
            Pro features launching soon
          </span>
          <span className="text-xs text-zinc-500">
            Unlimited reports and PDF export will be available soon.
          </span>
        </button>
        <ProComingSoonModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50"
    >
      {loading ? "Exporting..." : "Export PDF"}
    </button>
  );
}
