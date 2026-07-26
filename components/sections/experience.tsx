"use client";

import { motion } from "framer-motion";
import { Building2, GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import {
  education,
  experience,
  type ExperienceItem,
} from "@/data/experience";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="relative scroll-mt-16 py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_50%_0%,rgba(34,211,238,0.06),transparent)]"
      />
      <div className="relative mx-auto max-w-4xl px-6">
        <SectionHeading
          kicker={t.experience.title}
          heading={t.experience.heading}
          description={t.experience.description}
        />

        <ol className="relative space-y-10 border-l border-edge pl-6 sm:pl-8">
          {experience.map((item, index) => (
            <ExperienceEntry key={item.id} item={item} index={index} />
          ))}
        </ol>

        <EducationList />
      </div>
    </section>
  );
}

function EducationList() {
  const { locale, t } = useLanguage();

  if (education.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mt-14 border-t border-edge pt-10"
    >
      <h3 className="mb-5 text-xs font-semibold tracking-[0.3em] text-muted uppercase">
        {t.experience.educationTitle}
      </h3>
      <ul className="space-y-4">
        {education.map((item) => (
          <li
            key={item.id}
            data-cursor-target
            className="flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-xl border border-edge bg-surface px-5 py-4 transition-colors hover:border-accent/40"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <GraduationCap aria-hidden className="size-4 text-accent" />
              {item.school}
            </span>
            <span className="text-sm text-muted">
              {item.credential[locale]}
            </span>
            <span className="ml-auto font-mono text-xs text-muted">
              {item.period}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

interface ExperienceEntryProps {
  item: ExperienceItem;
  index: number;
}

function ExperienceEntry({ item, index }: ExperienceEntryProps) {
  const { locale, t } = useLanguage();

  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="relative"
    >
      {/* Timeline node */}
      <span
        aria-hidden
        className="absolute top-1.5 -left-[1.9rem] flex size-3.5 items-center justify-center sm:-left-[2.4rem]"
      >
        <span className="size-3.5 rounded-full border-2 border-accent bg-background shadow-[0_0_12px_-2px_var(--accent)]" />
      </span>

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-xl font-semibold">{item.role[locale]}</h3>
        {item.current ? (
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
            {t.experience.current}
          </span>
        ) : null}
      </div>

      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
          <Building2 aria-hidden className="size-4 text-accent" />
          {item.company}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin aria-hidden className="size-4" />
          {item.location}
        </span>
        <span className="font-mono text-xs">{item.period[locale]}</span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        {item.summary[locale]}
      </p>

      <p className="mt-6 mb-3 text-xs font-semibold tracking-[0.2em] text-muted uppercase">
        {t.experience.highlightsLabel}
      </p>
      <ul className="space-y-2.5">
        {item.highlights[locale].map((highlight, highlightIndex) => (
          <li
            key={highlightIndex}
            className="relative pl-5 text-sm leading-relaxed text-muted"
          >
            <span
              aria-hidden
              className="absolute top-2 left-0 size-1.5 rounded-full bg-accent/70"
            />
            {highlight}
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-2">
        {item.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-edge bg-surface px-2.5 py-1 text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </motion.li>
  );
}
