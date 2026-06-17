"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { revealVariants, staggerContainer, staggerItem, inViewOnce } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variants?: Variants;
}

/**
 * Scroll-triggered reveal: rises and un-tilts out of depth the first time it
 * enters the viewport. Under reduced motion the CSS layer collapses the
 * transition so content simply appears.
 */
export function Reveal({ children, className, delay = 0, variants }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants ?? revealVariants}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container: children declared with <StaggerItem> animate in
 * sequence as the group enters view.
 */
export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}
