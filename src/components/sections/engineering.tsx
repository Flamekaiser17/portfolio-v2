"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Navigation,
  ShoppingCart,
  Video,
} from "lucide-react";
import { AgentRelay, type RelayAgent } from "@/components/ui/agent-relay";
import { SectionHeading } from "@/components/section-heading";
import { ENGINEERING_INTERESTS, PROJECTS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";

const SYSTEM_AGENTS: RelayAgent[] = [
  {
    id: "vidcore",
    name: "VidCore",
    task: "ONNX · 14ms RAG",
    icon: <Video className="h-4 w-4" />,
    color: "#10b981",
  },
  {
    id: "trackhive",
    name: "TrackHive",
    task: "Redis GEO · 7.7ms",
    icon: <Navigation className="h-4 w-4" />,
    color: "#10b981",
  },
  {
    id: "scalecart",
    name: "ScaleCart",
    task: "PostgreSQL · ACID",
    icon: <ShoppingCart className="h-4 w-4" />,
    color: "#10b981",
  },
];

export function Engineering() {
  const [activeId, setActiveId] = useState<string>("vidcore");
  const reduceMotion = useReducedMotion();

  const activeProject =
    PROJECTS.find((project) => project.slug === activeId) ?? PROJECTS[0];

  return (
    <section id="engineering" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Engineering Interests"
          subtitle="Topics, routing patterns, and systems I actively study and apply"
        />

        {/* Interactive System Router Panel */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="mb-8 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 sm:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            {/* AgentRelay Diagram */}
            <div className="min-w-0 pb-4 lg:pb-0">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                System Router · Click to inspect
              </div>
              <AgentRelay
                agents={SYSTEM_AGENTS}
                value={activeId}
                onChange={setActiveId}
                label="Gateway"
                width={440}
                spacing={12}
                duration={680}
              />
            </div>

            {/* Active Route Readout */}
            {activeProject && (
              <div className="min-w-0 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background)/0.6)] p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.slug}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: reduceMotion ? 0 : 0.18 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        route → /{activeProject.slug}
                      </span>
                      {activeProject.database && (
                        <span className="rounded border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.6)] px-2 py-0.5 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                          {activeProject.database}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-base font-semibold tracking-tight text-[hsl(var(--foreground))]">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                      {activeProject.shortSummary || activeProject.description}
                    </p>

                    {activeProject.architectureFlow && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {activeProject.architectureFlow.map((step, index) => (
                          <div key={step} className="flex items-center gap-1.5">
                            <span className="rounded border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2 py-0.5 font-mono text-[10px] text-[hsl(var(--foreground))]">
                              {step}
                            </span>
                            {index <
                              (activeProject.architectureFlow?.length ?? 0) -
                                1 && (
                              <ArrowRight
                                className="h-3 w-3 shrink-0 text-[hsl(var(--muted-foreground)/0.7)]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {activeProject.stats && activeProject.stats.length > 0 && (
                      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[hsl(var(--border)/0.6)] pt-3.5">
                        {activeProject.stats.slice(0, 3).map((stat) => (
                          <div key={stat.label} className="min-w-0">
                            <div className="truncate font-mono text-sm font-semibold tabular-nums text-[hsl(var(--foreground))]">
                              {stat.value}
                            </div>
                            <div className="truncate text-[10px] text-[hsl(var(--muted-foreground))]">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ENGINEERING_INTERESTS.map((interest) => (
            <motion.div
              key={interest.title}
              variants={staggerItem}
              className="card-hover rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5"
            >
              <h3 className="text-sm font-semibold">{interest.title}</h3>
              <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                {interest.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
