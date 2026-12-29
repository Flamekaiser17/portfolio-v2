"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Users, BookOpen } from "lucide-react";
import { TIMELINE } from "@/lib/constants";
import { SectionHeading } from "@/components/section-heading";
import { staggerContainer, staggerItem, dotPulse } from "@/lib/animations";

const typeIcon = {
  education: GraduationCap,
  project: Code2,
  leadership: Users,
  learning: BookOpen,
};

export function Timeline() {
  return (
    <section id="timeline" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Timeline"
          subtitle="My engineering journey so far"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative"
        >
          {/* Vertical Line */}
          <div className="timeline-line absolute left-[19px] top-0 bottom-0 w-px md:left-1/2 md:-translate-x-px" />

          {TIMELINE.map((entry, i) => {
            const Icon = typeIcon[entry.type];
            const isRight = i % 2 === 1;

            return (
              <motion.div
                key={entry.title}
                variants={staggerItem}
                className="relative mb-8 last:mb-0 md:mb-12"
              >
                {/* Dot */}
                <motion.div
                  variants={dotPulse}
                  className="absolute left-[13px] top-1.5 z-10 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--background))] md:left-1/2 md:-translate-x-1.5"
                />

                {/* Content Card */}
                <div
                  className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${
                    isRight ? "md:ml-auto" : ""
                  }`}
                >
                  <div className="card-hover rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 sm:p-5">
                    <div className="mb-2 flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md border border-[hsl(var(--border)/0.7)] bg-[hsl(var(--muted))]">
                        <Icon className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[hsl(var(--muted-foreground))]">
                        {entry.year}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold">{entry.title}</h3>
                    <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
