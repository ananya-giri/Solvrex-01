"use client";

import type { ReactNode } from "react";

export function ResourceBounceCard({ children }: { children: ReactNode }) {
  return (
    <div className="h-full transition-all duration-300 ease-[cubic-bezier(0.22,1.55,0.36,1)] hover:-translate-y-2 hover:scale-[1.03]">
      {children}
    </div>
  );
}