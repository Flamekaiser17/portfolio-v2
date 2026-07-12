"use client";

import { motion } from "framer-motion";
import { ABOUT_TEXT, ABOUT_FOCUS, STATS } from "@/lib/constants";
import { SectionHeading } from "@/components/section-heading";
import { AnimatedCounter } from "@/components/animated-counter";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="About"
          subtitle="Engineering mindset and background"
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-4 lg:col-span-3"
          >
            {ABOUT_TEXT.map((paragraph, i) => (
              <motion.p
                key={i}
                variants={staggerItem}
                className="text-[hsl(var(--muted-foreground))] leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          {/* Focus Areas */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-2"
          >
            <div className="rounded-xl border p-6">
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                Focus Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {ABOUT_FOCUS.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border bg-[hsl(var(--muted))] px-3 py-1.5 text-sm"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {STATS.map((stat) => (
                  <AnimatedCounter
                    key={stat.label}
                    value={stat.value}
                    label={stat.label}
                    suffix="+"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
