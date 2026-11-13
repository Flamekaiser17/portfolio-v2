"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/constants";
import { SectionHeading } from "@/components/section-heading";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function Certifications() {
  if (CERTIFICATIONS.length === 0) return null;

  return (
    <section id="certifications" className="section-padding">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Certifications"
          subtitle="Certifications listed in my resume"
        />
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-3 sm:grid-cols-2"
        >
          {CERTIFICATIONS.map((certification) => (
            <motion.li
              key={certification}
              variants={staggerItem}
              className="card-hover flex items-center gap-3 rounded-xl border p-5"
            >
              <Award className="h-5 w-5 shrink-0 text-[hsl(var(--muted-foreground))]" />
              <span className="text-sm font-medium">{certification}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
