"use client";

import { motion } from "framer-motion";
import { Users, Mic } from "lucide-react";
import { EXPERIENCE } from "@/lib/constants";
import { SectionHeading } from "@/components/section-heading";
import { staggerContainer, staggerItem } from "@/lib/animations";

const typeIcon = {
  technical: Users,
  leadership: Mic,
};

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Experience"
          subtitle="Roles and contributions"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {EXPERIENCE.map((exp) => {
            const Icon = typeIcon[exp.type];
            return (
              <motion.div
                key={exp.organization}
                variants={staggerItem}
                className="card-hover rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-[hsl(var(--border)/0.7)] bg-[hsl(var(--muted))]">
                  <Icon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                </div>
                <h3 className="text-base font-semibold">{exp.role}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                  {exp.organization}
                </p>
                <p className="mt-3 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
