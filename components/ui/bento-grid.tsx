import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

/** Aceternity-style bento grid: 3 columns on desktop, auto rows. */
export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface BentoItemProps {
  children: ReactNode;
  /** Large items span 2 columns on desktop. */
  large?: boolean;
  className?: string;
}

export function BentoItem({ children, large = false, className }: BentoItemProps) {
  return (
    <div className={cn(large && "sm:col-span-2", className)}>{children}</div>
  );
}
