"use client";

import { MotionConfig, motion } from "motion/react";

import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import {
  EASE,
  revealContainer,
  revealItem,
} from "@/lib/motion";

export default function Education() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="section border-y border-[var(--line)] bg-[var(--surface-softer)]"
        id="education"
      >
        <div className="container">
          <motion.div
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            data-reveal=""
          >
            <SectionHeading
              kicker="My background"
              title="Education"
              description="Add your completed qualifications and relevant learning history here."
            />
          </motion.div>

          <motion.div
            className="grid gap-4 md:grid-cols-2"
            variants={revealContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {portfolio.education.map((item) => (
              <motion.article
                className="panel p-6 sm:p-7"
                key={`${item.degree}-${item.institution}`}
                variants={revealItem}
                whileHover={{
                  y: -4,
                  borderColor: "rgba(96, 165, 250, 0.35)",
                  transition: { duration: 0.22, ease: EASE },
                }}
                data-reveal=""
              >
                <p className="text-sm font-bold text-[var(--blue)]">{item.year}</p>

                <h3 className="mt-3 text-xl font-bold">{item.degree}</h3>

                <p className="mt-2 text-[var(--nav-link)]">{item.institution}</p>

                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
