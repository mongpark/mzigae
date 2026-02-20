"use client";

import { useState } from "react";
import ProComingSoonModal from "./ProComingSoonModal";

interface ProLockCardProps {
  title: string;
  children?: React.ReactNode;
  isPro?: boolean;
}

export default function ProLockCard({
  title,
  children,
  isPro = false,
}: ProLockCardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  if (isPro) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <p className="mb-4 text-sm font-medium text-zinc-500">{title}</p>
        {children}
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="relative block w-full overflow-hidden rounded-lg border border-zinc-200 bg-white text-left"
      >
        <div className="blur-sm select-none opacity-60">{children}</div>
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
          <p className="text-center text-sm font-medium text-zinc-600">
            Pro features launching soon
          </p>
          <p className="mt-1 text-center text-xs text-zinc-500">
            Unlimited reports and PDF export will be available soon.
          </p>
        </div>
      </button>
      <ProComingSoonModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
