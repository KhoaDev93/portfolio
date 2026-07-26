"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { GlowButton } from "@/components/ui/glow-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/components/providers/language-provider";
import { siteConfig } from "@/config/site";

interface SocialLink {
  name: string;
  href: string;
  icon: IconType;
}

const socialLinks: readonly SocialLink[] = [
  { name: "GitHub", href: siteConfig.links.github, icon: FaGithub },
  { name: "LinkedIn", href: siteConfig.links.linkedin, icon: FaLinkedinIn },
  { name: "Email", href: `mailto:${siteConfig.email}`, icon: FaEnvelope },
];

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative scroll-mt-16 py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(ellipse_50%_80%_at_50%_100%,rgba(34,211,238,0.1),transparent)]"
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <SectionHeading
          kicker={t.contact.title}
          heading={t.contact.heading}
          description={t.contact.description}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <GlowButton href={`mailto:${siteConfig.email}`} className="px-8">
            <Mail aria-hidden className="size-4" />
            {t.contact.emailCta}
          </GlowButton>

          <p className="mt-12 mb-6 text-xs font-semibold tracking-[0.3em] text-muted uppercase">
            {t.contact.socialHint}
          </p>

          <ul className="flex items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  data-cursor-target
                  className="focus-ring group flex size-12 items-center justify-center rounded-xl border border-edge bg-surface transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_24px_-6px_var(--accent)]"
                >
                  <link.icon
                    aria-hidden
                    className="size-5 text-muted transition-colors duration-300 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
