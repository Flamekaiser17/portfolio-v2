"use client";

import { motion } from "framer-motion";
import { ENGINEERING_INTERESTS } from "@/lib/constants";
import { SectionHeading } from "@/components/section-heading";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function Engineering() {
  return (
    <section id="engineering" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Engineering Interests"
          subtitle="Topics and patterns I actively study and apply"
        />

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
              className="card-hover rounded-xl border p-5"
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
