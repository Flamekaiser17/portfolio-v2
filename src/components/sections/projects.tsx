"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Lightbulb,
  Wrench,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { PROJECTS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  trackCaseStudyClick,
  trackGitHubClick,
  trackLiveDemoClick,
} from "@/lib/analytics";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const MAX_CARD_STACK_PILLS = 7;

function ArchitectureFlow({
  steps,
  compact = false,
}: {
  steps: string[];
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1.5",
        compact ? "py-1" : "py-2",
      )}
      aria-label={`Architecture flow: ${steps.join(" to ")}`}
    >
      {steps.map((step, index) => (
        <div key={step} className="flex items-center gap-1.5">
          <span
            className={cn(
              "rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.55)] font-mono text-[11px] text-[hsl(var(--foreground))]",
              compact ? "px-2 py-1" : "px-2.5 py-1.5",
            )}
          >
            {step}
          </span>
          {index < steps.length - 1 && (
            <ArrowRight
              className="h-3 w-3 shrink-0 text-[hsl(var(--muted-foreground)/0.7)]"
              aria-hidden="true"
            />
          )}
        </div>
      ))}
    </div>
  );
}

function ProjectDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Slide-over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={`drawer-title-${project.slug}`}
            initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              reduceMotion
                ? { duration: 0.1 }
                : { duration: 0.28, ease: [0.25, 1, 0.5, 1] }
            }
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[hsl(var(--border))] px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    id={`drawer-title-${project.slug}`}
                    className="text-xl font-semibold tracking-tight sm:text-2xl"
                  >
                    {project.title}
                  </h3>
                  {project.architecturePattern && (
                    <span className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))] px-2 py-0.5 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                      {project.architecturePattern}
                    </span>
                  )}
                </div>
                {project.shortSummary && (
                  <p className="mt-1.5 text-sm text-[hsl(var(--muted-foreground))]">
                    {project.shortSummary}
                  </p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                onClick={onClose}
                className="focus-ring flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
                aria-label="Close system design drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6 sm:px-8">
              {/* Key Metrics + Repo Meta */}
              {(project.stats?.length ||
                project.database ||
                project.repositorySize) && (
                <div className="space-y-4">
                  {project.stats && project.stats.length > 0 && (
                    <div className="grid grid-cols-3 gap-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.6)] p-4">
                      {project.stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col">
                          <span className="font-mono text-lg font-semibold tracking-tight tabular-nums text-[hsl(var(--foreground))] sm:text-xl">
                            {stat.value}
                          </span>
                          <span className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))]">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {(project.database || project.repositorySize) && (
                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[hsl(var(--muted-foreground))]">
                      {project.database && (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[hsl(var(--border))] px-2.5 py-1">
                          <Database className="h-3 w-3" />
                          {project.database}
                        </span>
                      )}
                      {project.repositorySize && (
                        <span className="rounded-md border border-[hsl(var(--border))] px-2.5 py-1">
                          {project.repositorySize}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Architecture Flow */}
              {project.architectureFlow && project.architectureFlow.length > 0 && (
                <div>
                  <div className="mb-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    Pipeline Flow
                  </div>
                  <ArchitectureFlow steps={project.architectureFlow} />
                </div>
              )}

              {/* Overview */}
              <div>
                <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                  Overview
                </h4>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {project.description}
                </p>
                {project.longDescription &&
                  project.longDescription !== project.description && (
                    <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                      {project.longDescription}
                    </p>
                  )}
              </div>

              {/* Architecture & Scalability */}
              {(project.architecture || project.scalability) && (
                <div className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.5)] p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    <Layers className="h-3.5 w-3.5" />
                    Architecture Breakdown
                  </div>
                  {project.architecture && (
                    <p className="text-sm leading-relaxed text-[hsl(var(--foreground)/0.9)]">
                      {project.architecture}
                    </p>
                  )}
                  {project.scalability && (
                    <p className="mt-3 border-t border-[hsl(var(--border)/0.6)] pt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                      <span className="font-medium text-[hsl(var(--foreground))]">
                        Scalability:{" "}
                      </span>
                      {project.scalability}
                    </p>
                  )}
                </div>
              )}

              {/* Key Engineering Highlights */}
              {project.resumeHighlights && project.resumeHighlights.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Key Engineering Highlights
                  </div>
                  <ul className="space-y-2.5">
                    {project.resumeHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2.5 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/80"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Challenges & Decisions */}
              {(project.challenges.length > 0 || project.decisions.length > 0) && (
                <div className="grid gap-6 sm:grid-cols-2">
                  {project.challenges.length > 0 && (
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                        <Wrench className="h-3.5 w-3.5" />
                        Engineering Challenges
                      </div>
                      <ul className="space-y-2.5">
                        {project.challenges.map((challenge) => (
                          <li
                            key={challenge}
                            className="rounded-lg border border-[hsl(var(--border)/0.8)] bg-[hsl(var(--background)/0.45)] p-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]"
                          >
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.decisions.length > 0 && (
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                        <Lightbulb className="h-3.5 w-3.5" />
                        Technical Decisions
                      </div>
                      <ul className="space-y-2.5">
                        {project.decisions.map((decision) => (
                          <li
                            key={decision}
                            className="rounded-lg border border-[hsl(var(--border)/0.8)] bg-[hsl(var(--background)/0.45)] p-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]"
                          >
                            {decision}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Full Tech Stack */}
              <div>
                <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                  Full Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))] px-2.5 py-1 font-mono text-[11px] text-[hsl(var(--foreground))]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Footer Links */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[hsl(var(--border))] bg-[hsl(var(--background)/0.5)] px-6 py-4 sm:px-8">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackGitHubClick(project.title)}
                  className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[hsl(var(--foreground))] px-4 py-2 text-xs font-medium text-[hsl(var(--background))] transition-opacity hover:opacity-90"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  View Repository
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLiveDemoClick(project.title)}
                  className="focus-ring inline-flex items-center gap-2 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-2 text-xs font-medium text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--accent))]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
              {project.caseStudy && (
                <a
                  href={project.caseStudy}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCaseStudyClick(project.title)}
                  className="focus-ring inline-flex items-center gap-2 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-2 text-xs font-medium text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--accent))]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Case Study
                </a>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastTriggerSlug = useRef<string | null>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);

  const openDrawer = (project: Project) => {
    lastTriggerSlug.current = project.slug;
    setSelectedProject(project);
  };

  const closeDrawer = () => {
    const slug = lastTriggerSlug.current;
    setSelectedProject(null);
    if (slug) {
      requestAnimationFrame(() => {
        triggerRefs.current[slug]?.focus();
      });
    }
  };

  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Featured Systems"
          subtitle="Production-grade backends engineered for reliability and low latency"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {featuredProjects.map((project, index) => {
            const isOrphanCard =
              featuredProjects.length % 2 === 1 &&
              index === featuredProjects.length - 1;
            const visibleStack = project.stack.slice(0, MAX_CARD_STACK_PILLS);
            const remainingStackCount =
              project.stack.length - visibleStack.length;

            return (
              <motion.div
                key={project.slug}
                variants={staggerItem}
                className={cn("h-full", isOrphanCard && "lg:col-span-2")}
              >
                <CardContainer containerClassName="h-full" className="h-full">
                  <CardBody className="card-hover flex h-full flex-col rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
                    {/* 1. Header */}
                    <CardItem className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-xl font-semibold tracking-tight text-[hsl(var(--foreground))]">
                          {project.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                          {project.shortSummary || project.description}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackGitHubClick(project.title)}
                            className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
                            title={`${project.title} GitHub Repository`}
                            aria-label={`${project.title} GitHub Repository`}
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackLiveDemoClick(project.title)}
                            className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
                            title={`${project.title} Live Demo`}
                            aria-label={`${project.title} Live Demo`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </CardItem>

                    {/* 2. Top 3 Monospace Metrics Strip */}
                    {project.stats && project.stats.length > 0 && (
                      <CardItem
                        className={cn(
                          "mt-5 grid grid-cols-3 gap-3 border-y border-[hsl(var(--border)/0.6)] py-3.5",
                          isOrphanCard && "lg:max-w-xl",
                        )}
                      >
                        {project.stats.slice(0, 3).map((stat) => (
                          <div key={stat.label} className="flex flex-col">
                            <span className="font-mono text-base font-semibold tracking-tight tabular-nums text-[hsl(var(--foreground))] sm:text-lg">
                              {stat.value}
                            </span>
                            <span className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))]">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </CardItem>
                    )}

                    {/* 3. Mini Horizontal Architecture Flow */}
                    {project.architectureFlow &&
                      project.architectureFlow.length > 0 && (
                        <CardItem className="mt-4">
                          <ArchitectureFlow
                            steps={project.architectureFlow}
                            compact
                          />
                        </CardItem>
                      )}

                    {/* 4. Compact Tech Stack Pills */}
                    <CardItem className="mt-4 flex flex-wrap gap-1.5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.6)] px-2 py-0.5 font-mono text-[11px] text-[hsl(var(--muted-foreground))]"
                        >
                          {tech}
                        </span>
                      ))}
                      {remainingStackCount > 0 && (
                        <span className="rounded-md border border-[hsl(var(--border)/0.6)] px-2 py-0.5 font-mono text-[11px] text-[hsl(var(--muted-foreground)/0.8)]">
                          +{remainingStackCount}
                        </span>
                      )}
                    </CardItem>

                    {/* 5. Primary CTA */}
                    <CardItem className="mt-auto pt-5">
                      <button
                        ref={(el) => {
                          triggerRefs.current[project.slug] = el;
                        }}
                        onClick={() => openDrawer(project)}
                        className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.5)] px-3.5 py-2 text-xs font-medium text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--border-hover))] hover:bg-[hsl(var(--accent))]"
                      >
                        View System Design
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </CardItem>
                  </CardBody>
                </CardContainer>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <ProjectDrawer project={selectedProject} onClose={closeDrawer} />
    </section>
  );
}
