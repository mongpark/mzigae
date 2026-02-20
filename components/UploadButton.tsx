"use client";

import Link from "next/link";

export default function UploadButton() {
  return (
    <Link
      href="/upload"
      className="inline-flex h-14 items-center justify-center rounded-lg bg-zinc-900 px-8 text-lg font-medium text-white hover:bg-zinc-800"
    >
      Upload CSV
    </Link>
  );
}
