"use client";

import dynamic from "next/dynamic";

const ParticleText = dynamic(() => import("./ParticleText"), {
  ssr: false,
  loading: () => (
    <span className="block text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[4rem] sm:leading-[1.04]">
      Let’s build the future together
    </span>
  ),
});

export function HeroHeadline() {
  return (
    <h1 className="pointer-events-auto relative h-[132px] w-full text-foreground sm:h-[200px]">
      <ParticleText
        text={"Let’s build the\nfuture together"}
        particleSize={2}
        density={3}
        color="currentColor"
        highlightColor="#007cf7"
        highlightMode="motion"
        shape="circle"
        intro="gather"
        scatter={120}
        gatherDuration={1400}
        stagger={360}
        clickBurst={true}
        burstStrength={0.9}
        pointerRepel={36}
        repelRadius={110}
        idleDrift={0.45}
        trigger="mount"
        fontSize="clamp(2.25rem, 5.2vw, 4rem)"
        fontWeight={600}
        fontFamily="inherit"
        align="left"
        glow={true}
      />
    </h1>
  );
}
