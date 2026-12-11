import type { Variants } from "motion/react";

/**
 * Shared motion tokens so every section uses the same timing and easing.
 * Keep these values in sync with the Hero, About, Skills, Project and
 * Contact animations.
 */

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Fade + slide-up used for headings, cards and panels. */
export const revealItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

/** Smaller fade + slide-up for chips, links and list rows. */
export const revealItemSmall: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE },
  },
};

/** Parent variant that staggers its motion children. */
export const revealContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.1,
    },
  },
};

/** Tighter stagger for compact groups such as chips and links. */
export const revealContainerTight: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.05,
      staggerChildren: 0.05,
    },
  },
};
