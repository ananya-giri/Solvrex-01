"use client";

import type { ReactNode } from "react";

export function ResourceBounceCard({ children }: { children: ReactNode }) {
  return (
    <div className="h-full transition-transform duration-300 ease-out hover:-translate-y-1">
      {children}
    </div>
  );
}