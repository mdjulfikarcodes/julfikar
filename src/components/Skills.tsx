"use client";

import { MotionConfig, motion, type Variants } from "motion/react";
import { Code2 } from "lucide-react";

import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE,
      delayChildren: 0.06,
      staggerChildren: 0.05,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE },
  },
};

const chipListVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 },
  },
};

const chipVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: EASE },
  },
};

export default function Skills() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="section" id="skills">
        <div className="container">
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            data-reveal=""
          >
            <SectionHeading
              kicker="What I work with"
              title="Skills & technologies"
              description="A growing toolkit for building accessible, responsive, and reliable web experiences."
            />
          </motion.div>

          <motion.div
            className="grid gap-5 md:grid-cols-3"
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {portfolio.skills.map((group) => (
              <motion.div
                className="panel p-6"
                key={group.category}
                variants={cardVariants}
                data-reveal=""
              >
                <motion.div
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-[var(--blue)]"
                  variants={cardItemVariants}
                >
                  <Code2 size={21} />
                </motion.div>

                <motion.h3
                  className="mb-4 text-lg font-bold"
                  variants={cardItemVariants}
                >
                  {group.category}
                </motion.h3>

                <motion.div
                  className="flex flex-wrap gap-2.5"
                  variants={chipListVariants}
                >
                  {group.items.map((skill) => (
                    <motion.span
                      className="skill-chip"
                      key={skill}
                      variants={chipVariants}
                      data-reveal=""
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
