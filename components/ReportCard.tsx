import Link from "next/link";

interface ReportCardProps {
  id: string;
  score: number;
  risk: string;
  opportunity: string;
  createdAt: string;
}

export default function ReportCard({
  id,
  score,
  risk,
  opportunity,
  createdAt,
}: ReportCardProps) {
  return (
    <Link
      href={`/report/${id}`}
      className="block rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-zinc-900">Score: {score}</p>
          <p className="text-sm text-zinc-500">
            Risk: {risk} · Opportunity: {opportunity}
          </p>
        </div>
        <p className="text-xs text-zinc-400">{createdAt}</p>
      </div>
    </Link>
  );
}
