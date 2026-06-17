"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, brand } from "@/config/siteConfig";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { easePrecise } from "@/lib/motion";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

/**
 * A side panel (not a full-screen overlay) that slides in from the right with
 * a slight 3D rotation and soft shadow. Closes on backdrop tap, escape, or
 * navigation.
 */
export function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            className="perspective-far fixed right-0 top-0 z-50 h-full w-[82%] max-w-sm lg:hidden"
            initial={{ x: "100%", rotateY: 14, opacity: 0.6 }}
            animate={{ x: 0, rotateY: 0, opacity: 1 }}
            exit={{ x: "100%", rotateY: 14, opacity: 0.4 }}
            transition={{ duration: 0.42, ease: easePrecise }}
            role="dialog"
            aria-label="Site navigation"
          >
            <div className="pp-panel-raised flex h-full flex-col gap-2 rounded-none border-l border-line-strong p-6 shadow-panel-lift">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-sm font-semibold tracking-tight text-ink">
                  {brand.wordmark}
                </span>
                <button
                  onClick={onClose}
                  aria-label="Close menu"
                  className="rounded-md p-1.5 text-ink-dim transition-colors hover:bg-white/5 hover:text-ink"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>

              <nav className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.04, ease: easePrecise }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between border-b border-line py-3.5 text-lg transition-colors",
                        isActive(link.href) ? "text-cyan" : "text-ink-dim hover:text-ink",
                      )}
                    >
                      {link.label}
                      <Icon name="arrow" size={16} className="opacity-40" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto pt-6">
                <Button href="/contact" className="w-full" size="lg">
                  Request demo
                </Button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
