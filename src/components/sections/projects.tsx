"use client";

import { motion } from "framer-motion";
import { ExternalLink, Layers, Wrench, Lightbulb, BookOpen } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { PROJECTS } from "@/lib/constants";
import { SectionHeading } from "@/components/section-heading";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  trackGitHubClick,
  trackLiveDemoClick,
  trackCaseStudyClick,
} from "@/lib/analytics";

export function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Featured Projects"
          subtitle="Production-grade systems I've designed and built"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="space-y-6"
        >
          {PROJECTS.filter((p) => p.featured).map((project) => (
            <motion.article
              key={project.slug}
              variants={staggerItem}
              className="card-hover group rounded-xl border p-6 sm:p-8"
            >
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[hsl(var(--muted-foreground))]">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Long Description */}
              <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                {project.longDescription}
              </p>

              {/* Stats / Metrics */}
              {project.stats && (
                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 border-y border-[hsl(var(--border))/0.3] py-3">
                  {project.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                        {stat.label}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[hsl(var(--foreground))]">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Stack */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border bg-[hsl(var(--muted))] px-2.5 py-1 text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Details Grid */}
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {/* Architecture */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    <Layers className="h-3 w-3" />
                    Architecture
                  </div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                    {project.architecture}
                  </p>
                </div>

                {/* Challenges */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    <Wrench className="h-3 w-3" />
                    Challenges
                  </div>
                  <ul className="space-y-1.5">
                    {project.challenges.map((c, i) => (
                      <li
                        key={i}
                        className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Decisions */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    <Lightbulb className="h-3 w-3" />
                    Decisions
                  </div>
                  <ul className="space-y-1.5">
                    {project.decisions.map((d, i) => (
                      <li
                        key={i}
                        className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* ─── Standardized Footer: Repository | Live Demo | Case Study ─── */}
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[hsl(var(--border))/0.3] pt-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackGitHubClick(project.title)}
                    className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] focus-ring"
                    aria-label={`${project.title} GitHub Repository`}
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Repository
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLiveDemoClick(project.title)}
                    className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] focus-ring"
                    aria-label={`${project.title} Live Demo`}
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
                    className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] focus-ring"
                    aria-label={`${project.title} Case Study`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Case Study
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
