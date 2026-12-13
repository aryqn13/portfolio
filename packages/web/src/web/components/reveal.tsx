import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Formerly a scroll reveal. Content now renders immediately: a 2009 page did
 * not animate in, and hiding sections until they were scrolled to meant you
 * had to scroll just to find out what was on the page. Kept as a plain
 * wrapper so the call sites stay unchanged.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}

/** Same, for the old page-load entrance. */
export function Enter({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
