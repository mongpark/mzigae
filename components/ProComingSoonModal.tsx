"use client";

interface ProComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EARLY_ACCESS_MAILTO =
  "mailto:support@mzigae.com?subject=MZIGAE%20Pro%20Early%20Access";

export default function ProComingSoonModal({
  isOpen,
  onClose,
}: ProComingSoonModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="max-w-sm rounded-xl border border-zinc-200 bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-center font-medium text-zinc-900">
          Pro features launching soon.
        </p>
        <p className="mt-2 text-center text-sm text-zinc-600">
          We&apos;re currently collecting early user feedback.
        </p>
        <a
          href={EARLY_ACCESS_MAILTO}
          className="mt-4 block text-center text-sm text-zinc-700 underline hover:text-zinc-900"
        >
          Request early access
        </a>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-md bg-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-300"
        >
          Close
        </button>
      </div>
    </div>
  );
}
