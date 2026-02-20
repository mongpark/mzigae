"use client";

import { useState } from "react";
import { scoreProperty } from "@/lib/propertyCompare";
import { formatKRW, formatPpm } from "@/lib/formatPrice";

interface PropertyCandidate {
  label: string;
  price: number;
  area?: number;
}

interface CompareRow {
  property: string;
  score: number;
  verdict: string;
  notes: string;
}

interface PropertyCompareSectionProps {
  marketAvgPrice: number;
  marketStdPrice: number;
  marketAvgPpm?: number;
  marketPpmStd?: number;
}

const LABELS = ["A", "B", "C"];

export default function PropertyCompareSection({
  marketAvgPrice,
  marketStdPrice,
  marketAvgPpm,
  marketPpmStd,
}: PropertyCompareSectionProps) {
  const [candidates, setCandidates] = useState<PropertyCandidate[]>([]);
  const [compareResults, setCompareResults] = useState<CompareRow[] | null>(null);
  const [compareBy, setCompareBy] = useState<"total" | "per_sqm">("total");

  const canAdd = candidates.length < 3;
  const hasPpmBaseline = (marketAvgPpm ?? 0) > 0 && (marketPpmStd ?? 0) >= 0;
  const allHaveArea = candidates.every((c) => (c.area ?? 0) > 0);

  function handleAddProperty() {
    if (!canAdd) return;
    const label = LABELS[candidates.length];
    setCandidates((prev) => [...prev, { label, price: 0 }]);
    setCompareResults(null);
  }

  function handlePriceChange(index: number, value: string) {
    const num = parseFloat(value) || 0;
    setCandidates((prev) =>
      prev.map((c, i) => (i === index ? { ...c, price: num } : c))
    );
    setCompareResults(null);
  }

  function handleAreaChange(index: number, value: string) {
    const num = parseFloat(value) || undefined;
    setCandidates((prev) =>
      prev.map((c, i) => (i === index ? { ...c, area: num } : c))
    );
    setCompareResults(null);
  }

  function handleRemove(index: number) {
    setCandidates((prev) => prev.filter((_, i) => i !== index));
    setCompareResults(null);
  }

  function handleCompare() {
    const valid = candidates.filter((c) => c.price > 0);
    if (valid.length === 0) return;

    const usePpm = compareBy === "per_sqm" && hasPpmBaseline && allHaveArea;
    const marketAvg = usePpm ? (marketAvgPpm ?? 0) : marketAvgPrice;
    const marketStd = usePpm ? (marketPpmStd ?? 1) : marketStdPrice;

    const rows: CompareRow[] = valid.map((c) => {
      const compareValue =
        usePpm && (c.area ?? 0) > 0 ? c.price / c.area! : c.price;
      const { score, verdict } = scoreProperty(
        compareValue,
        marketAvg,
        marketStd,
        usePpm
      );

      let notes: string;
      if (marketAvg > 0 && Number.isFinite(compareValue)) {
        const deltaPct = ((compareValue - marketAvg) / marketAvg) * 100;
        const valueFormatted = usePpm ? formatPpm(compareValue) : formatKRW(compareValue);
        const marketFormatted = usePpm ? formatPpm(marketAvg) : formatKRW(marketAvg);
        if (deltaPct < 0) {
          notes = `${Math.abs(deltaPct).toFixed(1)}% below market avg (${valueFormatted} vs ${marketFormatted})`;
        } else {
          notes = `${deltaPct.toFixed(1)}% above market avg (${valueFormatted} vs ${marketFormatted})`;
        }
      } else {
        notes = usePpm ? "near market average per sqm" : "near market average";
      }

      return {
        property: `Property ${c.label}`,
        score,
        verdict,
        notes,
      };
    });
    setCompareResults(rows);
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-zinc-900">
        Evaluate Properties (up to 3)
      </h3>

      {candidates.length === 0 && (
        <p className="mt-3 text-sm text-zinc-500">
          Enter property details to compare against the market.
        </p>
      )}

      {hasPpmBaseline ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-zinc-500">Compare by:</span>
          <button
            type="button"
            onClick={() => {
              setCompareBy("total");
              setCompareResults(null);
            }}
            className={`rounded px-2 py-1 text-sm ${compareBy === "total" ? "bg-zinc-200 font-medium" : "text-zinc-500"}`}
          >
            Total price
          </button>
          <button
            type="button"
            onClick={() => {
              setCompareBy("per_sqm");
              setCompareResults(null);
            }}
            className={`rounded px-2 py-1 text-sm ${compareBy === "per_sqm" ? "bg-zinc-200 font-medium" : "text-zinc-500"}`}
          >
            Price per sqm
          </button>
          <span className="text-xs text-zinc-400">Area unit: ㎡</span>
        </div>
      ) : (
        <p className="mt-2 text-xs text-zinc-500">
          Per-sqm baseline unavailable. Re-upload data with area.
        </p>
      )}

      <div className="mt-4 space-y-3">
        {candidates.map((c, i) => (
          <div
            key={i}
            className="flex flex-wrap items-center gap-3 rounded border border-zinc-200 bg-zinc-50 p-3"
          >
            <span className="font-medium text-zinc-700">Property {c.label}</span>
            <label className="flex items-center gap-1">
              <span className="text-sm text-zinc-500">Price</span>
              <input
                type="number"
                value={c.price || ""}
                onChange={(e) => handlePriceChange(i, e.target.value)}
                placeholder="Required"
                className="w-28 rounded border border-zinc-300 px-2 py-1 text-sm"
              />
            </label>
            <label className="flex items-center gap-1">
              <span className="text-sm text-zinc-500">Area (㎡)</span>
              <input
                type="number"
                value={c.area ?? ""}
                onChange={(e) => handleAreaChange(i, e.target.value)}
                placeholder="Optional"
                className="w-24 rounded border border-zinc-300 px-2 py-1 text-sm"
              />
            </label>
            <button
              type="button"
              onClick={() => handleRemove(i)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={handleAddProperty}
          disabled={!canAdd}
          className="rounded-md bg-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 disabled:opacity-50"
        >
          Add property
        </button>
        <button
          type="button"
          onClick={handleCompare}
          disabled={candidates.filter((c) => c.price > 0).length === 0}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          Compare
        </button>
      </div>

      {compareBy === "per_sqm" && hasPpmBaseline && !allHaveArea && candidates.length > 0 && (
        <p className="mt-2 text-xs text-amber-600">
          Price per sqm requires area for all properties. Add area or switch to total price.
        </p>
      )}

      {compareResults && compareResults.length > 0 && (
        <div className="mt-6 overflow-x-auto">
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
              {compareResults.map((row, i) => (
                <tr key={i} className="border-b border-zinc-100">
                  <td className="py-2">{row.property}</td>
                  <td className="py-2">{row.score}</td>
                  <td className="py-2">{row.verdict}</td>
                  <td className="py-2 text-zinc-600">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
