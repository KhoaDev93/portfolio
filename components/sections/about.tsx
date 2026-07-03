"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { LogoLoop } from "@/components/ui/logo-loop";
import { useLanguage } from "@/components/providers/language-provider";
import { techStack } from "@/data/tech-stack";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading kicker={t.about.title} heading={t.about.heading} />

        <div className="mx-auto grid max-w-4xl gap-10 lg:grid-cols-[1.4fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-4"
          >
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-muted leading-relaxed">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="grid content-start gap-4"
          >
            {t.about.stats.map((stat) => (
              <div
                key={stat.label}
                data-cursor-target
                className="rounded-xl border border-edge bg-surface px-5 py-4 transition-colors hover:border-accent/40"
              >
                <dt className="order-last mt-1 text-sm text-muted">
                  {stat.label}
                </dt>
                <dd className="font-mono text-2xl font-bold text-accent">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <p className="mb-8 text-center text-xs font-semibold tracking-[0.3em] text-muted uppercase">
            {t.about.stackTitle}
          </p>
          <LogoLoop items={techStack} />
        </motion.div>
      </div>
    </section>
  );
}
