import type { Variants, Transition } from "framer-motion";

/**
 * Shared Framer Motion vocabulary.
 *
 * Everything keys off `easePrecise` so micro-interactions, section reveals,
 * and page transitions feel like one coherent, restrained motion system —
 * "navigating within the same 3D control room" rather than disparate effects.
 * (Typed as a cubic-bezier tuple so it's assignable to a transition `ease`.)
 */
export const easePrecise: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const springSoft: Transition = {
  type: "spring",
  stiffness: 180,
  damping: 26,
  mass: 0.9,
};

/** Section reveal: rises and tilts gently out of depth. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 26, rotateX: 6, transformPerspective: 1200 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: easePrecise },
  },
};

/** Staggered container for grids of cards. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: easePrecise },
  },
};

/** Page-enter transition used by app/template.tsx. */
export const pageVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: easePrecise },
  },
};

/** Standard viewport config for whileInView reveals. */
export const inViewOnce = { once: true, amount: 0.25 } as const;
