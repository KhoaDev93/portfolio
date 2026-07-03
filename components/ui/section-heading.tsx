"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  /** Small uppercase kicker, e.g. "Projects". */
  kicker: string;
  heading: string;
  description?: string;
}

export function SectionHeading({
  kicker,
  heading,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto mb-14 max-w-2xl text-center"
    >
      <span className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">
        {kicker}
      </span>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {heading}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-muted text-pretty">{description}</p>
      ) : null}
    </motion.div>
  );
}
