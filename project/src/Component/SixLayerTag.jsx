import React from "react";

// The line shown above the main heading on every database page.
export default function SixLayerTag() {
  return (
    <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-tint px-4 py-2 text-sm font-medium text-ink">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-ok shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.800-7-5.500-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
      6 layers of verification by our team
    </p>
  );
}
