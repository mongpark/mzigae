"use client";

export default function MarketLevelBadge() {
  return (
    <span
      className="inline-flex cursor-help items-center rounded-full bg-zinc-200 px-2.5 py-0.5 text-xs font-medium text-zinc-700"
      title="Scores reflect overall market condition from your uploaded transactions, not a single listing."
    >
      Market-level report
    </span>
  );
}
