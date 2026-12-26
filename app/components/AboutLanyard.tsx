"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

const Lanyard = dynamic(() => import("./Lanyard"), {
  ssr: false,
  loading: () => null,
});

let preloadStarted = false;

/**
 * Warm the three.js lanyard chunk before the user lands on /about.
 * Called on hover/focus/touch of the About nav links so the chunk
 * download and parse happen before navigation, not during it.
 */
export function preloadAboutLanyard() {
  if (preloadStarted || typeof window === "undefined") return;
  preloadStarted = true;
  import("./Lanyard").catch(() => {
    preloadStarted = false;
  });
}

export function AboutLanyard() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [ready, setReady] = useState(false);

  return (
    <div className="relative h-full w-full">
      {/* Instant placeholder: paints on navigation while the 3D chunk
          loads and WebGL initialises, then fades out on first frame.
          Also the graceful fallback if WebGL is unavailable. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex flex-col items-center transition-opacity duration-500 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="h-[16dvh] w-9 border-x border-border bg-surface-subtle" />
        <div className="flex aspect-[1.6/2.25] w-[min(300px,68vw)] animate-pulse flex-col items-center justify-center gap-3 rounded-[28px] border border-border bg-surface">
          <span className="h-2 w-16 rounded-full bg-border-strong" />
          <span className="h-2 w-24 rounded-full bg-border" />
          <span className="h-2 w-20 rounded-full bg-border" />
        </div>
      </div>
      <span role="status" className="sr-only">
        {ready ? "" : "Loading interactive founder card"}
      </span>

      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <Lanyard
          frontImage={isLight ? "/lanyard-front-light.svg" : "/lanyard-front.svg"}
          backImage={isLight ? "/lanyard-back-light.svg" : "/lanyard-back.svg"}
          cardColor={isLight ? "#f4f7fc" : "#07090e"}
          strapColor={isLight ? "#dbe3ef" : "#0b0f19"}
          finish="matte"
          metal="silver"
          orientation="portrait"
          anchor="center"
          size={0.68}
          strapLength={0.34}
          strapWidth={0.58}
          cornerRadius={0.3}
          breeze={0}
          damping={0.65}
          interactive={true}
          intro={true}
          onReady={() => setReady(true)}
        />
      </div>
    </div>
  );
}
