"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ExternalLink,
  FileText,
  Mail,
} from "lucide-react";
import { GithubIcon, LeetCodeIcon, LinkedInIcon } from "@/components/icons";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { TechText } from "@/components/ui/tech-text";
import { useToast } from "@/components/ui/toast";
import { PERSONAL, SOCIAL_LINKS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  trackEmailCopied,
  trackGmailComposeOpened,
  trackLeetCodeClick,
  trackLinkedInClick,
  trackResumeDownload,
  trackResumePreview,
} from "@/lib/analytics";

type ResumeAction = "download" | "preview";

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL.email}`;

const socialIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  github: GithubIcon,
  linkedin: LinkedInIcon,
  code: LeetCodeIcon,
  mail: Mail,
};

const socialTrackMap: Record<string, (() => void) | undefined> = {
  LinkedIn: trackLinkedInClick,
  LeetCode: trackLeetCodeClick,
};

function ConfigJsonBody() {
  return (
    <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed tabular-nums sm:p-6 sm:text-[13px]">
      <code>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">{"{"}</span>
        {"\n"}
        {"  "}
        <span className="text-sky-700 dark:text-sky-300">&quot;engineer&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">: </span>
        <span className="text-emerald-700 dark:text-emerald-400">
          &quot;Shivansh Rajput&quot;
        </span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">,</span>
        {"\n"}
        {"  "}
        <span className="text-sky-700 dark:text-sky-300">&quot;focus&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">: [</span>
        <span className="text-emerald-700 dark:text-emerald-400">&quot;Backend&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">, </span>
        <span className="text-emerald-700 dark:text-emerald-400">
          &quot;Distributed Systems&quot;
        </span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">, </span>
        <span className="text-emerald-700 dark:text-emerald-400">&quot;AI&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">],</span>
        {"\n"}
        {"  "}
        <span className="text-sky-700 dark:text-sky-300">&quot;highlights&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">: {"{"}</span>
        {"\n"}
        {"    "}
        <span className="text-sky-700 dark:text-sky-300">
          &quot;trackhive_p95&quot;
        </span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">: </span>
        <span className="text-emerald-700 dark:text-emerald-300">
          &quot;7.7ms (down from 2.6s)&quot;
        </span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">,</span>
        {"\n"}
        {"    "}
        <span className="text-sky-700 dark:text-sky-300">
          &quot;vidcore_rag&quot;
        </span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">: </span>
        <span className="text-emerald-700 dark:text-emerald-300">
          &quot;14ms · 93% prompt shrink&quot;
        </span>
        {"\n"}
        {"  "}
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">{"}"},</span>
        {"\n"}
        {"  "}
        <span className="text-sky-700 dark:text-sky-300">&quot;stack&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">: [</span>
        <span className="text-emerald-700 dark:text-emerald-400">&quot;Node.js&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">, </span>
        <span className="text-emerald-700 dark:text-emerald-400">&quot;Python&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">, </span>
        <span className="text-emerald-700 dark:text-emerald-400">
          &quot;PostgreSQL&quot;
        </span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">, </span>
        <span className="text-emerald-700 dark:text-emerald-400">&quot;Redis&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">, </span>
        <span className="text-emerald-700 dark:text-emerald-400">&quot;Docker&quot;</span>
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">]</span>
        {"\n"}
        <span className="text-[hsl(var(--muted-foreground)/0.75)]">{"}"}</span>
      </code>
    </pre>
  );
}

export function Hero() {
  const { toast } = useToast();

  const handleResume = (action: ResumeAction) => {
    if (action === "download") {
      trackResumeDownload();
      // Force download via anchor element so browser triggers save dialog
      const a = document.createElement("a");
      a.href = PERSONAL.resumeDownload;
      a.download = "SHIVANSH_RESUME.pdf";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast("Resume download started!");
      return;
    }

    trackResumePreview();
    window.open(PERSONAL.resumePreview, "_blank", "noopener,noreferrer");
  };

  const handleCopyEmail = () => {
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
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20">
      {/* Dot Grid Background */}
      <div className="dot-grid radial-fade absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-12">
          {/* Left Column — Text & Actions */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="min-w-0 text-left"
          >
            {/* Status Pill */}
            <motion.div variants={staggerItem} className="mb-4 flex">
              <div className="inline-flex items-center gap-2 rounded-full border bg-[hsl(var(--card)/0.85)] px-3.5 py-1.5 font-mono text-xs text-[hsl(var(--muted-foreground))]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Open for SDE-1 / Backend / AI Intern (2027)</span>
              </div>
            </motion.div>

            {/* Interactive Vector Wordmark */}
            <motion.div
              variants={staggerItem}
              className="mb-2 -ml-2 h-[72px] w-full max-w-full overflow-hidden sm:h-[88px]"
            >
              <TechText
                text="Shivansh"
                fontWeight={700}
                fontSize={72}
                letterSpacing={-0.04}
                align="left"
                color="hsl(var(--foreground))"
                strokeColor="hsl(var(--muted-foreground))"
                reveal="letter"
                dashLength={4}
                dashGap={2}
                strokeWidth={1.25}
                specks={12}
                intro="none"
                clickKick
                draggable
                guides={false}
                sweep
              />
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={staggerItem}
              className="text-3xl font-bold tracking-tight leading-[1.1] sm:text-4xl lg:text-[2.75rem]"
            >
              I build backend systems that{" "}
              <span className="gradient-text">stay fast under load.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={staggerItem}
              className="mt-5 max-w-lg text-base leading-relaxed text-[hsl(var(--muted-foreground))] sm:text-[17px]"
            >
              {PERSONAL.name} · B.Tech ECE &apos;27 @ {PERSONAL.college}.
              Building distributed APIs, real-time pipelines &amp; applied AI
              systems.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              variants={staggerItem}
              className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
              <button
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="focus-ring inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[hsl(var(--foreground))] px-5 py-2.5 text-sm font-medium text-[hsl(var(--background))] transition-opacity hover:opacity-90"
              >
                View Architecture
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="inline-flex shrink-0 items-center divide-x divide-[hsl(var(--border))] overflow-hidden rounded-lg border bg-[hsl(var(--card))] text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--border-hover))] focus-within:ring-2 focus-within:ring-[hsl(var(--ring))] focus-within:ring-offset-2 focus-within:ring-offset-[hsl(var(--background))]">
                <button
                  onClick={() => handleResume("download")}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-medium outline-none transition-colors hover:bg-[hsl(var(--accent))]"
                  aria-label="Download Resume PDF"
                >
                  <FileText className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                  Resume (PDF)
                </button>
                <button
                  onClick={() => handleResume("preview")}
                  className="inline-flex cursor-pointer items-center justify-center px-3 py-2.5 text-[hsl(var(--muted-foreground))] outline-none transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
                  title="Preview Resume in new tab"
                  aria-label="Preview Resume in new tab"
                >
                  <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </motion.div>

            {/* Minimal Social Icon Row */}
            <motion.div
              variants={staggerItem}
              className="mt-6 flex items-center gap-1"
              aria-label="Social links"
            >
              {SOCIAL_LINKS.map((link) => {
                const Icon = socialIconMap[link.icon];
                const isMail = link.icon === "mail";

                if (isMail) {
                  return (
                    <button
                      key={link.name}
                      onClick={handleCopyEmail}
                      className="focus-ring inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
                      title={`Copy ${PERSONAL.email}`}
                      aria-label={`Copy email address ${PERSONAL.email}`}
                    >
                      {Icon && <Icon className="h-4 w-4" />}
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
                    className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
                    title={link.name}
                    aria-label={link.name}
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column — IDE / JSON Config Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1], delay: 0.12 }}
            className="w-full min-w-0"
          >
            <CardContainer>
              <CardBody className="card-hover overflow-hidden rounded-xl border bg-[hsl(var(--card))] shadow-sm dark:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)]">
                {/* Window Chrome */}
                <CardItem className="flex items-center justify-between border-b border-[hsl(var(--border)/0.8)] bg-[hsl(var(--muted)/0.45)] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--foreground)/0.15)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--foreground)/0.15)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--foreground)/0.15)]" />
                  </div>
                  <span className="font-mono text-[11px] text-[hsl(var(--muted-foreground))]">
                    shivansh.config.json
                  </span>
                  <div className="w-10" aria-hidden="true" />
                </CardItem>

                {/* JSON Body */}
                <CardItem>
                  <ConfigJsonBody />
                </CardItem>
              </CardBody>
            </CardContainer>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="mt-14 hidden justify-center lg:flex"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4 text-[hsl(var(--muted-foreground)/0.7)]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
