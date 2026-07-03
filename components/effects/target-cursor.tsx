"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const FINE_POINTER_QUERY = "(pointer: fine)";

function subscribeToPointerType(onChange: () => void): () => void {
  const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getFinePointerSnapshot(): boolean {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

/** SSR renders without the custom cursor; the client upgrades after mount. */
function getFinePointerServerSnapshot(): boolean {
  return false;
}

const RETICLE_SIZE = 40;
const TARGET_PADDING = 12;
const SPRING = { stiffness: 350, damping: 28, mass: 0.6 };

interface TargetLock {
  x: number;
  y: number;
  width: number;
  height: number;
}

const CORNERS = [
  { position: "top-0 left-0", path: "M1 9V4a3 3 0 0 1 3-3h5" },
  { position: "top-0 right-0", path: "M1 1h5a3 3 0 0 1 3 3v5" },
  { position: "bottom-0 right-0", path: "M9 1v5a3 3 0 0 1-3 3H1" },
  { position: "bottom-0 left-0", path: "M9 9H4a3 3 0 0 1-3-3V1" },
] as const;

/**
 * Custom "target cursor": a dot that tracks the pointer 1:1 plus a
 * spring-trailed reticle. Hovering any element marked with
 * `data-cursor-target` snaps the reticle around that element's bounds.
 * Renders nothing on touch devices or when reduced motion is preferred.
 */
export function TargetCursor() {
  const [pressed, setPressed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeToPointerType,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  );
  const enabled = finePointer && !prefersReducedMotion;

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const reticleX = useSpring(dotX, SPRING);
  const reticleY = useSpring(dotY, SPRING);
  const reticleW = useSpring(RETICLE_SIZE, SPRING);
  const reticleH = useSpring(RETICLE_SIZE, SPRING);

  useEffect(() => {
    if (!enabled) return;

    document.body.dataset.customCursor = "true";

    let lock: TargetLock | null = null;

    const applyPosition = (clientX: number, clientY: number) => {
      dotX.set(clientX);
      dotY.set(clientY);
      if (!lock) {
        reticleX.set(clientX);
        reticleY.set(clientY);
      }
    };

    const findTarget = (node: EventTarget | null): HTMLElement | null => {
      if (!(node instanceof Element)) return null;
      return node.closest<HTMLElement>("[data-cursor-target]");
    };

    const handleMove = (event: MouseEvent) => {
      const target = findTarget(event.target);
      if (target) {
        const rect = target.getBoundingClientRect();
        lock = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          width: rect.width + TARGET_PADDING,
          height: rect.height + TARGET_PADDING,
        };
        reticleX.set(lock.x);
        reticleY.set(lock.y);
        reticleW.set(lock.width);
        reticleH.set(lock.height);
      } else {
        lock = null;
        reticleW.set(RETICLE_SIZE);
        reticleH.set(RETICLE_SIZE);
      }
      applyPosition(event.clientX, event.clientY);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      delete document.body.dataset.customCursor;
    };
  }, [enabled, dotX, dotY, reticleX, reticleY, reticleW, reticleH]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999]"
    >
      {/* Center dot — follows the pointer 1:1 */}
      <motion.div style={{ x: dotX, y: dotY }} className="absolute top-0 left-0">
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ scale: pressed ? 0.6 : 1 }}
            transition={{ duration: 0.15 }}
            className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]"
          />
        </div>
      </motion.div>

      {/* Trailing reticle — locks onto [data-cursor-target] elements */}
      <motion.div
        style={{
          x: reticleX,
          y: reticleY,
          width: reticleW,
          height: reticleH,
        }}
        className="absolute top-0 left-0"
      >
        <div className="size-full -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ scale: pressed ? 0.9 : 1 }}
            transition={{ duration: 0.15 }}
            className="relative size-full"
          >
            {CORNERS.map((corner) => (
              <svg
                key={corner.position}
                viewBox="0 0 10 10"
                className={`absolute ${corner.position} size-2.5 text-accent drop-shadow-[0_0_6px_var(--accent)]`}
              >
                <path
                  d={corner.path}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
