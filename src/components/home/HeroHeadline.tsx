"use client";

import BlurText from "@/components/react-bits/BlurText";

interface HeroHeadlineProps {
  text: string;
}

export function HeroHeadline({ text }: HeroHeadlineProps) {
  return (
    <BlurText
      as="h1"
      text={text}
      animateBy="words"
      direction="bottom"
      trigger="load"
      effect="blur"
      delay={60}
      stepDuration={0.35}
      blur={5}
      distance={14}
      className="mt-3 font-display text-[clamp(2.25rem,1.5rem+3.2vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.03em] text-ink"
    />
  );
}
