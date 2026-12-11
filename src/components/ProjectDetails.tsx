"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, type Variants } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
} from "lucide-react";

import type { portfolio } from "@/data/portfolio";
import {
  EASE,
  revealContainer,
  revealContainerTight,
  revealItem,
  revealItemSmall,
} from "@/lib/motion";

export type Project = (typeof portfolio.projects)[number];

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE, delay: 0.08 },
  },
};

export default function ProjectDetails({
  project,
  hasLiveDemo,
}: {
  project: Project;
  hasLiveDemo: boolean;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <main className="container min-h-screen py-12 sm:py-16">
        <motion.div
          variants={revealItemSmall}
          initial="hidden"
          animate="visible"
          data-reveal=""
        >
          <Link
            href="/#projects"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--text)]"
          >
            <ArrowLeft size={16} /> Back to all projects
          </Link>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <motion.div
            variants={revealContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              className="section-kicker"
              variants={revealItemSmall}
              data-reveal=""
            >
              {project.category}
            </motion.p>

            <motion.h1
              className="section-title mt-3"
              variants={revealItemSmall}
              data-reveal=""
            >
              {project.name}
            </motion.h1>

            <motion.p
              className="section-copy"
              variants={revealItemSmall}
              data-reveal=""
            >
              {project.description}
            </motion.p>

            <motion.div
              className="mt-7 flex flex-wrap gap-3"
              variants={revealItemSmall}
              data-reveal=""
            >
              {hasLiveDemo ? (
                <a
                  className="btn btn-primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={17} /> Live Project
                </a>
              ) : (
                <span
                  className="btn btn-secondary cursor-not-allowed opacity-60"
                  aria-disabled="true"
                >
                  <ExternalLink size={17} /> Live demo coming soon
                </span>
              )}

              <a
                className="btn btn-secondary"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub Repository
              </a>
            </motion.div>

            <motion.div
              className="project-art mt-9"
              variants={imageVariants}
              data-reveal=""
            >
              <Image
                src={project.image}
                alt={`${project.name} project screenshot`}
                width={1200}
                height={675}
                priority
              />
            </motion.div>
          </motion.div>

          <motion.aside
            className="panel h-fit p-6 sm:p-7"
            variants={revealContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              className="section-kicker"
              variants={revealItemSmall}
              data-reveal=""
            >
              Project overview
            </motion.p>

            <motion.h2
              className="mt-3 text-xl font-bold"
              variants={revealItemSmall}
              data-reveal=""
            >
              Technology stack
            </motion.h2>

            <motion.div
              className="mt-4 flex flex-wrap gap-2"
              variants={revealContainerTight}
            >
              {project.tech.map((tech) => (
                <motion.span
                  className="skill-chip"
                  key={tech}
                  variants={revealItemSmall}
                  whileHover={{
                    y: -2,
                    transition: { duration: 0.22, ease: EASE },
                  }}
                  data-reveal=""
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              className="mt-7 border-t border-[var(--line)] pt-6"
              variants={revealItemSmall}
              data-reveal=""
            >
              <h2 className="text-xl font-bold">Project links</h2>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                {hasLiveDemo ? (
                  <a
                    className="flex items-center gap-2 text-[var(--nav-link)] hover:text-[var(--text)]"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={16} className="text-[var(--blue)]" /> Open
                    live demo <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="flex items-center gap-2 text-[var(--muted)]">
                    <ExternalLink size={16} className="text-[var(--muted)]" /> Live
                    demo coming soon
                  </span>
                )}

                <a
                  className="flex items-center gap-2 text-[var(--nav-link)] hover:text-[var(--text)]"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} className="text-[var(--blue)]" /> View source code{" "}
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.aside>
        </div>

        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-2"
          variants={revealContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.section
            className="panel p-6 sm:p-8"
            variants={revealItem}
            data-reveal=""
          >
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <span className="rounded-lg bg-blue-400/10 p-2 text-[var(--blue)]">
                <CheckCircle2 size={18} />
              </span>
              Challenges faced
            </h2>

            <motion.ul className="mt-5 space-y-4" variants={revealContainerTight}>
              {project.challenges.map((item) => (
                <motion.li
                  className="flex gap-3 text-sm leading-7 text-[var(--muted)]"
                  key={item}
                  variants={revealItemSmall}
                  data-reveal=""
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--blue)]" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.section>

          <motion.section
            className="panel p-6 sm:p-8"
            variants={revealItem}
            data-reveal=""
          >
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <span className="rounded-lg bg-violet-400/10 p-2 text-[var(--purple)]">
                <ArrowUpRight size={18} />
              </span>
              Future improvements
            </h2>

            <motion.ul className="mt-5 space-y-4" variants={revealContainerTight}>
              {project.improvements.map((item) => (
                <motion.li
                  className="flex gap-3 text-sm leading-7 text-[var(--muted)]"
                  key={item}
                  variants={revealItemSmall}
                  data-reveal=""
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--purple)]" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.section>
        </motion.div>

        <motion.div
          className="mt-10 text-center"
          variants={revealItemSmall}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          data-reveal=""
        >
          <Link className="btn btn-secondary" href="/#projects">
            <ArrowLeft size={16} /> Explore more projects
          </Link>
        </motion.div>
      </main>
    </MotionConfig>
  );
}
