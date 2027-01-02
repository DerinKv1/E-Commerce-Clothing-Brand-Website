"use client";

import { useEffect, useState } from "react";
import Silk from "@/components/react-bits/Silk";

export function HeroAnimatedBackdrop() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = () => setReducedMotion(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#efeae1]"
    >
      <Silk
        speed={5.5}
        scale={1.15}
        color="#D6CEC0"
        sheenColor="#FAF8F4"
        noiseIntensity={0.65}
        rotation={-0.38}
        sheen={0.48}
        depth={0.72}
        glow={0.1}
        ripple={0.42}
        wave={0.72}
        lightMode={true}
        mouseInteraction={!reducedMotion}
        interactionStrength={0.75}
        clickRipple={false}
        intro={true}
        fade={0.3}
        paused={reducedMotion}
        className="h-full w-full"
      />
      {/* Left contrast lift so hero display copy remains crisp */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(246,244,240,0.68)_0%,rgba(246,244,240,0.32)_44%,transparent_78%)]" />
      {/* Bottom fade into canvas so hero flows seamlessly into section 01 */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,#F6F4F0_0%,transparent_100%)]" />
    </div>
  );
}
