"use client";

import { motion } from "framer-motion";
import { pageVariants } from "@/lib/motion";

/**
 * A `template` (unlike `layout`) remounts on every navigation, so wrapping the
 * page here gives us a clean cinematic enter transition for each route — the
 * incoming page rises out of depth and resolves from a soft blur — while the
 * persistent layout (nav, footer, 3D scene) stays mounted underneath. This is
 * what makes navigation feel like moving within one control room rather than
 * reloading separate pages.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="show"
      style={{ transformPerspective: 1400 }}
    >
      {children}
    </motion.div>
  );
}
