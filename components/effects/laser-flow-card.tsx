import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LaserFlowCardProps {
  children: ReactNode;
  /** Pair of CSS colors driving the animated laser border. */
  colors?: readonly [string, string];
  className?: string;
}

/**
 * Card wrapper with a "Laser Flow" border (ReactBits style): a conic
 * gradient beam orbits the card edge with a blurred glow copy underneath.
 * The animation lives in globals.css (`.laser-card`) and speeds up on hover.
 */
export function LaserFlowCard({
  children,
  colors,
  className,
}: LaserFlowCardProps) {
  const style = colors
    ? ({
        "--laser-color-1": colors[0],
        "--laser-color-2": colors[1],
      } as CSSProperties)
    : undefined;

  return (
    <div
      style={style}
      className={cn(
        "laser-card h-full rounded-2xl border border-edge bg-surface",
        className,
      )}
    >
      {children}
    </div>
  );
}
