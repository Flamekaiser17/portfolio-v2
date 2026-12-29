"use client";

import { motion } from "framer-motion";
import { TECH_STACK } from "@/lib/constants";
import { SectionHeading } from "@/components/section-heading";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function TechStack() {
  return (
    <section id="stack" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Tech Stack"
          subtitle="Technologies I use to build production systems"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {TECH_STACK.map((category) => (
            <motion.div
              key={category.category}
              variants={staggerItem}
              className="card-hover rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5"
            >
              <div className="mb-1 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                {category.category}
              </div>
              <p className="mb-4 text-xs text-[hsl(var(--muted-foreground)/0.7)]">
                {category.description}
              </p>
              <ul className="space-y-2.5">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                      {item.description}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
