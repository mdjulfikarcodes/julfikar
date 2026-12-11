"use client";

import { MotionConfig, motion } from "motion/react";

import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import {
  EASE,
  revealContainer,
  revealItem,
} from "@/lib/motion";

export default function Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="section" id="experience">
        <div className="container">
          <motion.div
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            data-reveal=""
          >
            <SectionHeading
              kicker="What I've done"
              title="Experience & learning"
              description="Include real employment, internships, volunteer work, or relevant project-based experience."
            />
          </motion.div>

          <motion.div
            className="relative ml-2 border-l border-[var(--blue)]/30 pl-7"
            variants={revealContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {portfolio.experience.map((item) => (
              <motion.article
                className="panel relative mb-5 p-6 sm:p-7"
                key={`${item.role}-${item.company}`}
                variants={revealItem}
                whileHover={{
                  borderColor: "rgba(96, 165, 250, 0.35)",
                  transition: { duration: 0.22, ease: EASE },
                }}
                data-reveal=""
              >
                <span className="absolute -left-[34px] top-7 h-3 w-3 rounded-full border-2 border-[var(--blue)] bg-[var(--bg)]" />

                <p className="text-sm font-semibold text-[var(--blue)]">
                  {item.period}
                </p>

                <h3 className="mt-2 text-xl font-bold">{item.role}</h3>

                <p className="mt-1 text-sm text-[var(--nav-link)]">{item.company}</p>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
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
