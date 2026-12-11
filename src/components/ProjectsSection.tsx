"use client";

import { Code2 } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { revealContainer, revealItem } from "@/lib/motion";

export default function ProjectsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className="section border-y border-[var(--line)] bg-[var(--surface-softer)]"
        id="projects"
      >
        <div className="container">
          <motion.div
            className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
            variants={revealContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={revealItem} data-reveal="">
              <SectionHeading
                kicker="Selected work"
                title="Projects I've built"
                description="Explore a few projects and open each case study for the technology stack, challenges, and future plans."
              />
            </motion.div>

            <motion.span
              className="eyebrow mb-10"
              variants={revealItem}
              data-reveal=""
            >
              <Code2 size={15} />
              {portfolio.projects.length} featured projects
            </motion.span>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portfolio.projects.map((project, index) => (
              <ProjectCard
                project={project}
                index={index}
                key={project.slug}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
