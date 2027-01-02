import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";

export type CircleFillVariant = "earth" | "ink";

interface CircleFillButtonProps {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit" | "reset";
  variant?: CircleFillVariant;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

const VARIANT_CLASSES: Record<
  CircleFillVariant,
  {
    root: string;
    circle: string;
  }
> = {
  earth: {
    root: "border-accent-earth bg-accent-earth/[0.08] text-accent-earth focus-visible:outline-accent-earth",
    circle: "bg-accent-earth",
  },
  ink: {
    root: "border-ink bg-ink/[0.05] text-ink focus-visible:outline-ink",
    circle: "bg-ink",
  },
};

export function CircleFillButton({
  children,
  href,
  type = "button",
  variant = "earth",
  className = "",
  onClick,
}: CircleFillButtonProps) {
  const styles = VARIANT_CLASSES[variant];
  const rootClasses = `group relative inline-flex min-h-11 cursor-pointer items-center justify-center overflow-hidden rounded-full border px-5 py-2.5 text-sm leading-none font-medium whitespace-nowrap hover:scale-[1.03] focus-visible:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100 ${styles.root} ${className}`;

  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-elevated group-focus-visible:text-elevated">
        {children}
      </span>
      <span
        aria-hidden="true"
        data-testid="circle-fill-bg"
        className={`pointer-events-none absolute aspect-square w-[135%] rounded-full scale-0 group-hover:scale-100 group-focus-visible:scale-100 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:scale-100 motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:group-hover:opacity-100 motion-reduce:group-focus-visible:opacity-100 ${styles.circle}`}
      />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={rootClasses} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={rootClasses} onClick={onClick}>
      {inner}
    </button>
  );
}
