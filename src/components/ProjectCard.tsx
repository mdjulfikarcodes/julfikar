"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, type Variants } from "motion/react";
import { ArrowUpRight, Code2 } from "lucide-react";
import type { portfolio } from "@/data/portfolio";

export type Project = (typeof portfolio.projects)[number];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE,
      delay: Math.min(index * 0.08, 0.32),
    },
  }),
  hover: {
    y: -6,
    scale: 1.012,
    borderColor: "rgba(96, 165, 250, 0.45)",
    transition: { duration: 0.25, ease: EASE },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: EASE, delay: 0.04 },
  },
  hover: {
    scale: 1.06,
    transition: { duration: 0.45, ease: EASE },
  },
};

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.article
        className="panel group p-4"
        variants={cardVariants}
        custom={index}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        whileHover="hover"
        data-project-reveal=""
      >
        <motion.div
          className="project-art"
          variants={imageVariants}
          data-project-reveal=""
        >
          <Image src={project.image} alt={`${project.name} project preview`} width={760} height={420} />
        </motion.div>
        <div className="px-1 pb-1 pt-5">
          <p className="text-xs font-bold uppercase tracking-[.13em] text-[var(--blue)]">{project.category}</p>
          <h3 className="mt-2 text-xl font-bold">{project.name}</h3>
          <p className="mt-3 min-h-[72px] text-sm leading-6 text-[var(--muted)]">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((tech) => <span className="rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] px-2.5 py-1 text-xs text-[var(--nav-link)]" key={tech}>{tech}</span>)}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4">
            <span className="flex items-center gap-2 text-xs text-[var(--muted)]"><Code2 size={15} /> Case study</span>
            <Link className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--blue)] hover:text-[var(--text)]" href={`/projects/${project.slug}`}>
              View Details <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </motion.article>
    </MotionConfig>
  );
}
