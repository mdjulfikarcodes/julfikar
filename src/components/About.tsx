"use client";

import { MotionConfig, motion, type Variants } from "motion/react";
import { Code2, Heart, Sparkles, type LucideIcon } from "lucide-react";

import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

const chipListVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.07,
    },
  },
};

const chipVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE },
  },
};

const highlights: { Icon: LucideIcon; label: string }[] = [
  { Icon: Code2, label: "Problem solving" },
  { Icon: Heart, label: "Thoughtful design" },
  { Icon: Sparkles, label: "Continuous learning" },
];

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="section border-y border-[var(--line)] bg-[var(--surface-softer)]"
        id="about"
      >
        <motion.div
          className="container grid gap-10 md:grid-cols-[.7fr_1.3fr]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={itemVariants} data-reveal="">
            <SectionHeading
              kicker="A little about me"
              title="Building for the web, one idea at a time."
            />
          </motion.div>

          <motion.div
            className="panel p-6 sm:p-8"
            variants={itemVariants}
            data-reveal=""
          >
            <p className="leading-8 text-[var(--nav-link)]">{portfolio.about}</p>

            <motion.div
              className="mt-6 flex flex-wrap gap-3"
              variants={chipListVariants}
            >
              {highlights.map(({ Icon, label }) => (
                <motion.span
                  className="skill-chip"
                  key={label}
                  variants={chipVariants}
                  data-reveal=""
                >
                  <Icon size={16} /> {label}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
