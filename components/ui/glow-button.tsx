import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const glowButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-background shadow-[0_0_24px_-6px_var(--accent)] hover:shadow-[0_0_36px_-4px_var(--accent)] hover:brightness-110",
        outline:
          "border border-edge bg-surface/60 text-foreground backdrop-blur hover:border-accent/50 hover:text-accent hover:shadow-[0_0_24px_-8px_var(--accent)]",
      },
      size: {
        default: "px-6 py-3",
        sm: "px-4 py-2 text-xs",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

interface GlowButtonProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof glowButtonVariants> {
  children: ReactNode;
}

/** Glowing CTA rendered as an anchor — portfolio CTAs are all links. */
export function GlowButton({
  variant,
  size,
  className,
  children,
  ...props
}: GlowButtonProps) {
  return (
    <a
      data-cursor-target
      className={cn(glowButtonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </a>
  );
}
