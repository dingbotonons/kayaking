"use client";
import { useState } from "react";
import Link from "next/link";

/** Dismissible mobile booking CTA for money/hub pages. */
export function MobileStickyCta() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 lg:hidden flex items-center gap-2">
      <Link
        href="/best-bioluminescent-kayaking-tours"
        className="flex-1 inline-flex items-center justify-center h-12 px-6 rounded-md bg-coral hover:bg-coral-hover text-[#16262B] font-bold text-sm shadow-md"
      >
        Check tour dates →
      </Link>
      <button
        type="button"
        aria-label="Dismiss booking bar"
        onClick={() => setOpen(false)}
        className="w-12 h-12 rounded-full bg-white border border-teal/20 text-teal font-bold shadow-md"
      >
        ×
      </button>
    </div>
  );
}
