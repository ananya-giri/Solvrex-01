"use client";

import { useEffect, useRef, useState } from "react";

export interface FaqItem {
  code: string;
  question: string;
  answer: string;
}

interface FaqAnimatedListProps {
  items: FaqItem[];
  stagger?: number;
  showGradients?: boolean;
  selectOnHover?: boolean;
  enableArrowNavigation?: boolean;
  initialSelectedIndex?: number;
  onItemSelect?: (item: FaqItem, index: number) => void;
}

export function FaqAnimatedList({
  items,
  stagger = 0.05,
  showGradients = true,
  selectOnHover = true,
  enableArrowNavigation = true,
  initialSelectedIndex = -1,
  onItemSelect,
}: FaqAnimatedListProps) {
  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex);
  const [mounted, setMounted] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  function selectIndex(index: number, shouldScroll = false) {
    setSelectedIndex(index);
    onItemSelect?.(items[index], index);
    if (shouldScroll) {
      itemRefs.current[index]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!enableArrowNavigation || items.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next =
        selectedIndex < 0 ? 0 : Math.min(items.length - 1, selectedIndex + 1);
      selectIndex(next, true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev =
        selectedIndex < 0 ? items.length - 1 : Math.max(0, selectedIndex - 1);
      selectIndex(prev, true);
    }
  }

  return (
    <div
      ref={listRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="listbox"
      aria-label="Frequently asked questions"
      className="relative rounded-3xl border border-border/80 bg-surface/50 p-3 outline-none focus-visible:ring-2 focus-visible:ring-[#007cf7]/60 sm:p-4"
    >
      {showGradients && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 rounded-t-3xl bg-gradient-to-b from-background/80 to-transparent" />
      )}

      <div className="max-h-[540px] space-y-2.5 overflow-y-auto pr-1 [scrollbar-color:rgba(120,140,170,0.35)_transparent] [scrollbar-width:thin]">
        {items.map((item, index) => {
          const isSelected = selectedIndex === index;

          return (
            <button
              key={item.code}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              role="option"
              aria-selected={isSelected}
              onMouseEnter={() => {
                if (selectOnHover) selectIndex(index, false);
              }}
              onClick={() => selectIndex(index, false)}
              style={{
                transitionDelay: mounted ? "0ms" : `${index * stagger}s`,
                animationDelay: `${index * stagger}s`,
              }}
              className={`group relative flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1.4,0.36,1)] sm:gap-5 sm:p-6 ${
                mounted
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-3 scale-[0.97] opacity-0"
              } ${
                isSelected
                  ? "-translate-y-0.5 scale-[1.01] border-[#007cf7]/75 bg-surface shadow-[0_0_30px_rgba(0,124,247,0.2)]"
                  : "border-border bg-surface/90 hover:border-[#007cf7]/45"
              }`}
            >
              <span
                className={`inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-md border text-xs font-semibold transition-colors ${
                  isSelected
                    ? "border-[#007cf7] bg-[#007cf7]/20 text-white"
                    : "border-[#007cf7]/35 bg-[#007cf7]/15 text-[#68b5ff]"
                }`}
              >
                {item.code}
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-foreground sm:text-base">
                  {item.question}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.answer}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {showGradients && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 rounded-b-3xl bg-gradient-to-t from-background/80 to-transparent" />
      )}
    </div>
  );
}