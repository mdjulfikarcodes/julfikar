"use client";

import Image from "next/image";
import { MotionConfig, motion, type Variants } from "motion/react";
import { ArrowRight, Github, Linkedin, MapPin } from "lucide-react";

import { portfolio } from "@/data/portfolio";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.06,
      staggerChildren: 0.08,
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

const profileVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, delay: 0.22, ease: EASE },
  },
};

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="container grid min-h-[660px] items-center gap-12 py-16 md:grid-cols-[1.15fr_.85fr] md:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            className="eyebrow"
            variants={itemVariants}
            data-hero-reveal=""
          >
            <span className="dot" />
            Available for learning & opportunities
          </motion.span>

          <motion.p
            className="mt-7 text-sm font-semibold text-[var(--nav-link)]"
            variants={itemVariants}
            data-hero-reveal=""
          >
            HELLO, I&apos;M
          </motion.p>

          <motion.h1
            className="mt-2 text-5xl font-black leading-[1.04] tracking-[-.055em] sm:text-6xl lg:text-7xl"
            variants={itemVariants}
            data-hero-reveal=""
          >
            {portfolio.name.split(" ")[0]}{" "}
            <span className="gradient-text">
              {portfolio.name.split(" ").slice(1).join(" ")}
            </span>
          </motion.h1>

          <motion.h2
            className="mt-5 text-xl font-bold text-[var(--text)] sm:text-2xl"
            variants={itemVariants}
            data-hero-reveal=""
          >
            {portfolio.designation}
          </motion.h2>

          <motion.p
            className="section-copy mt-5 max-w-xl"
            variants={itemVariants}
            data-hero-reveal=""
          >
            {portfolio.shortIntro}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            variants={itemVariants}
            data-hero-reveal=""
          >
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <button className="btn btn-primary">Download Resume</button>
            </a>

            <a className="btn btn-secondary" href="#projects">
              Explore Projects <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]"
            variants={itemVariants}
            data-hero-reveal=""
          >
            <span className="flex items-center gap-2">
              <MapPin size={15} />
              {portfolio.location}
            </span>

            <a
              className="flex items-center gap-2 hover:text-[var(--text)]"
              href={portfolio.socials.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} />
              GitHub
            </a>

            <a
              className="flex items-center gap-2 hover:text-[var(--text)]"
              href={portfolio.socials.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} />
              LinkedIn
            </a>
          </motion.div>
        </motion.div>

        {/* Profile Card - Floating cards removed */}
        <motion.div
          className="relative mx-auto w-full max-w-[390px]"
          variants={profileVariants}
          initial="hidden"
          animate="visible"
          data-hero-reveal=""
        >
          <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-2xl" />

          <div className="panel relative p-4">
            <div className="rounded-[18px] border border-[var(--line)] bg-[var(--panel-inner)] p-5">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              </div>

              <div className="flex flex-col items-center py-5 text-center">
                <div className="relative mb-5 h-40 w-40 overflow-hidden rounded-full border-2 border-[var(--blue)]/60 bg-gradient-to-br from-blue-500/30 to-violet-500/30 p-1">
                  <Image
                    src="/Protfolio.png"
                    alt="Profile photo"
                    width={320}
                    height={320}
                    className="h-full w-full rounded-full object-cover"
                    priority
                  />
                </div>

                <h3 className="text-2xl font-extrabold">
                  {portfolio.name}
                </h3>

                <p className="mt-1 text-sm text-[var(--blue)]">
                  {portfolio.designation}
                </p>

                <p className="mt-4 max-w-xs text-sm leading-6 text-[var(--muted)]">
                  Curious mind. Thoughtful UI. Clean code. Always learning.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-4 text-center">
                <div>
                  <p className="text-xl font-black">03+</p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">
                    Projects
                  </p>
                </div>

                <div>
                  <p className="text-xl font-black">UI</p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">
                    Focused
                  </p>
                </div>

                <div>
                  <p className="text-xl font-black">∞</p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">
                    Learning
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
