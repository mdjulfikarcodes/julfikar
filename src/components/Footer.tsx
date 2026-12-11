"use client";

import Link from "next/link";
import { ArrowUp, Code2 } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { portfolio } from "@/data/portfolio";
import { revealContainer, revealItemSmall } from "@/lib/motion";

export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.footer
        className="border-t border-[var(--line)] py-8"
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <motion.div variants={revealItemSmall} data-reveal="">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <Code2 size={19} className="text-[var(--blue)]" /> {portfolio.name}
            </Link>
          </motion.div>

          <motion.p
            className="text-xs text-[var(--muted)]"
            variants={revealItemSmall}
            data-reveal=""
          >
            © {new Date().getFullYear()} {portfolio.name}. Built with Next.js.
          </motion.p>

          <motion.div variants={revealItemSmall} data-reveal="">
            <Link
              href="/#top"
              className="btn btn-secondary"
              aria-label="Back to top"
            >
              <ArrowUp size={16} /> Back to top
            </Link>
          </motion.div>
        </div>
      </motion.footer>
    </MotionConfig>
  );
}
