"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { TechItem } from "@/data/tech-stack";

interface LogoLoopProps {
  items: readonly TechItem[];
  /** Full loop duration in seconds. */
  duration?: number;
  className?: string;
}

/**
 * Infinite horizontal logo marquee (ReactBits "Logo Loop" style).
 * The track holds two copies of the item list and translates by -50%,
 * producing a seamless loop. Pauses on hover; edges fade via CSS mask.
 */
export function LogoLoop({ items, duration = 32, className }: LogoLoopProps) {
  const trackStyle = {
    "--logo-loop-duration": `${duration}s`,
  } as CSSProperties;

  return (
    <div
      className={cn(
        "logo-loop-mask group/loop relative w-full overflow-hidden",
        className,
      )}
    >
      <div
        style={trackStyle}
        className="animate-logo-scroll flex w-max group-hover/loop:[animation-play-state:paused]"
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item) => (
              <li key={`${copy}-${item.name}`} className="mx-4 sm:mx-6">
                <div
                  data-cursor-target
                  className="group/logo flex items-center gap-3 rounded-xl border border-edge bg-surface px-5 py-3 transition-colors duration-300 hover:border-accent/40"
                >
                  <item.icon
                    aria-hidden
                    className="size-6 text-muted transition-all duration-300 group-hover/logo:scale-110 group-hover/logo:text-(--brand)"
                    style={{ "--brand": item.color } as CSSProperties}
                  />
                  <span className="text-sm font-medium whitespace-nowrap text-muted transition-colors duration-300 group-hover/logo:text-foreground">
                    {item.name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
