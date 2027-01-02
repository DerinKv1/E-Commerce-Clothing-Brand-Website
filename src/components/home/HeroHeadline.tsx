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
      className="mt-3 font-display text-[clamp(2.75rem,1.8rem+3.8vw,5rem)] leading-[1.02] font-normal tracking-[-0.015em] text-ink"
    />
  );
}
