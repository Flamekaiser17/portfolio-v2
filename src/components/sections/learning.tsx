"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { CURRENT_LEARNING } from "@/lib/constants";
import { SectionHeading } from "@/components/section-heading";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function Learning() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Currently Learning"
          subtitle="Technologies and concepts I'm actively exploring"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap gap-3"
        >
          {CURRENT_LEARNING.map((topic) => (
            <motion.div
              key={topic}
              variants={staggerItem}
              className="card-hover flex items-center gap-2 rounded-lg border px-4 py-2.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
              <span className="text-sm font-medium">{topic}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
