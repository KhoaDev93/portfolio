"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin, Sparkles } from "lucide-react";
import { ChibiAvatar } from "@/components/effects/chibi-avatar";
import { GlowButton } from "@/components/ui/glow-button";
import { useLanguage } from "@/components/providers/language-provider";
import { siteConfig } from "@/config/site";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16"
    >
      {/* Layered backdrop: grid texture + radial glow orbs */}
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(34,211,238,0.14),transparent)]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent-secondary/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* ---- Intro ---- */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 text-xs font-medium text-accent">
              <Sparkles aria-hidden className="size-3.5" />
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-8 text-lg text-muted sm:text-xl"
          >
            <span aria-hidden>👋</span> {t.hero.greeting}{" "}
            <span className="font-semibold text-foreground">
              {siteConfig.name}
            </span>
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {t.hero.headlineTop}{" "}
            <span className="text-glow bg-gradient-to-r from-accent via-sky-400 to-accent-secondary bg-clip-text text-transparent">
              {t.hero.headlineHighlight}
            </span>{" "}
            {t.hero.headlineBottom}
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-base text-muted text-pretty sm:text-lg lg:mx-0"
          >
            {t.hero.description}
          </motion.p>

          <motion.ul
            variants={item}
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
          >
            {t.hero.highlights.map((highlight) => (
              <li
                key={highlight}
                data-cursor-target
                className="rounded-full border border-edge bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-foreground/90 backdrop-blur transition-colors hover:border-accent/40"
              >
                {highlight}
              </li>
            ))}
            <li className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur">
              <MapPin aria-hidden className="size-3.5 text-accent" />
              {siteConfig.location}
            </li>
          </motion.ul>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <GlowButton href="#projects">
              {t.hero.ctaPrimary}
              <ArrowRight aria-hidden className="size-4" />
            </GlowButton>
            <GlowButton href={`mailto:${siteConfig.email}`} variant="outline">
              {t.hero.ctaSecondary}
            </GlowButton>
          </motion.div>
        </motion.div>

        {/* ---- Chibi avatar ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="order-first lg:order-none"
        >
          <ChibiAvatar alt={t.hero.avatarAlt} />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        data-cursor-target
        aria-label={t.hero.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="focus-ring absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 text-muted transition-colors hover:text-accent"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ArrowDown aria-hidden className="size-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
