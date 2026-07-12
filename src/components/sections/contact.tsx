"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedInIcon, LeetCodeIcon } from "@/components/icons";
import { PERSONAL, SOCIAL_LINKS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useToast } from "@/components/ui/toast";
import {
  trackEmailCopied,
  trackGmailComposeOpened,
  trackLinkedInClick,
  trackLeetCodeClick,
} from "@/lib/analytics";

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL.email}`;

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedInIcon,
  code: LeetCodeIcon,
  mail: Mail,
};

const socialTrackMap: Record<string, (() => void) | undefined> = {
  LinkedIn: trackLinkedInClick,
  LeetCode: trackLeetCodeClick,
};

export function Contact() {
  const { toast } = useToast();

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL.email);
    trackEmailCopied();
    toast("Email copied to clipboard!", "success", {
      label: "Open Gmail",
      onClick: () => {
        trackGmailComposeOpened();
        window.open(GMAIL_COMPOSE_URL, "_blank", "noopener,noreferrer");
      },
    });
  };

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.h2
            variants={staggerItem}
            className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Great Together</span>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="mx-auto mt-4 max-w-lg text-[hsl(var(--muted-foreground))] leading-relaxed"
          >
            I&apos;m currently open to backend engineering and full-stack
            development opportunities. If you&apos;re working on something
            interesting, I&apos;d love to hear about it.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            {SOCIAL_LINKS.map((link) => {
              const Icon = iconMap[link.icon];
              const isMail = link.icon === "mail";

              if (isMail) {
                return (
                  <button
                    key={link.name}
                    onClick={handleCopyEmail}
                    className="card-hover inline-flex cursor-pointer items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[hsl(var(--accent))] focus-ring"
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    {link.name}
                    <ArrowUpRight className="h-3 w-3 text-[hsl(var(--muted-foreground))]" />
                  </button>
                );
              }

              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => socialTrackMap[link.name]?.()}
                  className="card-hover inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[hsl(var(--accent))] focus-ring"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {link.name}
                  <ArrowUpRight className="h-3 w-3 text-[hsl(var(--muted-foreground))]" />
                </a>
              );
            })}
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="mt-6 text-sm text-[hsl(var(--muted-foreground))]"
          >
            Or reach me directly at{" "}
            <button
              onClick={handleCopyEmail}
              className="underline cursor-pointer underline-offset-4 transition-colors hover:text-[hsl(var(--foreground))] focus-ring rounded"
            >
              {PERSONAL.email}
            </button>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
