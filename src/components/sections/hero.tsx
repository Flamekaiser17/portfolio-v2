"use client";

import { motion } from "framer-motion";
import { ArrowDown, FileText, FolderOpen, Send, ExternalLink } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useToast } from "@/components/ui/toast";
import { trackResumeDownload, trackResumePreview } from "@/lib/analytics";

type ResumeAction = "download" | "preview";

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

  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden">
      {/* Dot Grid Background */}
      <div className="dot-grid radial-fade absolute inset-0" aria-hidden="true" />

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-3xl px-6 text-center"
      >
        {/* Status */}
        <motion.div variants={staggerItem} className="mb-8 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm text-[hsl(var(--muted-foreground))]">
            <span className="relative flex h-2 w-2">
              <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={staggerItem}
          className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text">{PERSONAL.name}</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={staggerItem}
          className="mt-4 text-lg font-medium text-[hsl(var(--muted-foreground))] sm:text-xl"
        >
          {PERSONAL.title}{" "}
          <span className="mx-2 text-[hsl(var(--border))]">·</span>{" "}
          {PERSONAL.subtitle}
        </motion.p>

        {/* Description */}
        <motion.p
          variants={staggerItem}
          className="mx-auto mt-6 max-w-xl text-base text-[hsl(var(--muted-foreground))] leading-relaxed sm:text-lg"
        >
          {PERSONAL.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={staggerItem}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="inline-flex items-center divide-x divide-[hsl(var(--background))/0.2] overflow-hidden rounded-lg bg-[hsl(var(--foreground))] text-[hsl(var(--background))] focus-within:ring-2 focus-within:ring-[hsl(var(--ring))] focus-within:ring-offset-2">
            <button
              onClick={() => handleResume("download")}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 outline-none"
              aria-label="Download Resume PDF"
            >
              <FileText className="h-4 w-4" />
              Download Resume
            </button>
            <button
              onClick={() => handleResume("preview")}
              className="inline-flex items-center justify-center px-3 py-2.5 transition-opacity hover:opacity-90 outline-none"
              title="Preview Resume in new tab"
              aria-label="Preview Resume in new tab"
            >
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
          <button
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[hsl(var(--accent))] focus-ring"
          >
            <FolderOpen className="h-4 w-4" />
            View Projects
          </button>
          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] focus-ring"
          >
            <Send className="h-4 w-4" />
            Contact Me
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={staggerItem}
          className="mt-16 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
