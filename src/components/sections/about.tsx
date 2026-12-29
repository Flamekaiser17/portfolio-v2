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
            <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
              <h3 className="mb-4 text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                Focus Areas
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {ABOUT_FOCUS.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.6)] px-2.5 py-1 font-mono text-xs text-[hsl(var(--foreground))]"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[hsl(var(--border)/0.6)] pt-6">
                {STATS.map((stat) => (
                  <AnimatedCounter
                    key={stat.label}
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    label={stat.label}
                    detail={stat.detail}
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
