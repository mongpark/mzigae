import { formatKRW, formatPpm } from "@/lib/formatPrice";

interface MarketBaselineCardProps {
  avgPrice: number;
  priceStd: number;
  avgPpm?: number;
  ppmStd?: number;
}

export default function MarketBaselineCard({
  avgPrice,
  priceStd,
  avgPpm,
  ppmStd,
}: MarketBaselineCardProps) {
  const hasPpm = (avgPpm ?? 0) > 0;

  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
      <h3 className="text-sm font-semibold text-zinc-700">Market Baseline</h3>
      <dl className="mt-2 space-y-1 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-zinc-500">Avg price</dt>
          <dd className="font-medium text-zinc-900">{formatKRW(avgPrice)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-zinc-500">Price std</dt>
          <dd className="font-medium text-zinc-900">{formatKRW(priceStd)}</dd>
        </div>
        {hasPpm && (
          <>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Avg ₩/㎡</dt>
              <dd className="font-medium text-zinc-900">
                {formatPpm(avgPpm ?? 0)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">₩/㎡ std</dt>
              <dd className="font-medium text-zinc-900">
                {formatPpm(ppmStd ?? 0)}
              </dd>
            </div>
          </>
        )}
      </dl>
    </div>
  );
}
