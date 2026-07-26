"use client";

import { motion } from "framer-motion";
import { ExternalLink, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { LaserFlowCard } from "@/components/effects/laser-flow-card";
import { BentoGrid, BentoItem } from "@/components/ui/bento-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative scroll-mt-16 py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(167,139,250,0.06),transparent)]"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker={t.projects.title}
          heading={t.projects.heading}
          description={t.projects.description}
        />

        <BentoGrid>
          {projects.map((project, index) => (
            <BentoItem key={project.id} large={project.size === "large"}>
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.1,
                  ease: "easeOut",
                }}
                className="h-full"
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            </BentoItem>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const { locale, t } = useLanguage();

  return (
    <LaserFlowCard colors={project.laserColors} className="group">
      <article
        data-cursor-target
        className="flex h-full flex-col overflow-hidden rounded-2xl"
      >
        {/* Visual header */}
        <div
          className={cn(
            "relative h-36 shrink-0 bg-gradient-to-br",
            project.gradient,
          )}
        >
          <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
          <span className="absolute bottom-4 left-5 font-mono text-xs text-muted">
            {`0${index + 1}`}
          </span>
        </div>

        <div className="flex grow flex-col p-5 sm:p-6">
          <h3 className="text-lg font-semibold transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          {project.org ? (
            <p className="mt-1 text-xs font-medium tracking-wide text-accent/80">
              {project.org}
            </p>
          ) : null}
          {project.role ? (
            <p className="mt-2 font-mono text-xs text-foreground/70">
              {project.role[locale]}
            </p>
          ) : null}
          <p className="mt-2 grow text-sm leading-relaxed text-muted">
            {project.description[locale]}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-edge bg-surface-raised px-2.5 py-1 text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center gap-4 border-t border-edge pt-4">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-target
                className="focus-ring inline-flex items-center gap-1.5 rounded text-xs font-semibold text-accent transition-opacity hover:opacity-80"
              >
                <ExternalLink aria-hidden className="size-3.5" />
                {t.projects.liveDemo}
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-target
                className="focus-ring inline-flex items-center gap-1.5 rounded text-xs font-semibold text-muted transition-colors hover:text-foreground"
              >
                <FaGithub aria-hidden className="size-3.5" />
                {t.projects.sourceCode}
              </a>
            ) : null}
            {project.internal && !project.repoUrl ? (
              <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Lock aria-hidden className="size-3.5" />
                {t.projects.internalNote}
              </p>
            ) : null}
          </div>
        </div>
      </article>
    </LaserFlowCard>
  );
}
