"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, brand } from "@/config/siteConfig";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

/** The Powerpath wordmark with a subtle 3D perspective tilt on hover. */
function Wordmark() {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5 perspective-near" aria-label={`${brand.name} home`}>
      <span className="relative grid h-7 w-7 place-items-center">
        {/* stylized "power node" mark */}
        <span className="absolute inset-0 rounded-md border border-cyan/40 bg-cyan-soft transition-transform duration-300 ease-precise group-hover:[transform:rotateY(28deg)]" />
        <Icon name="bolt" size={15} className="relative text-cyan" />
      </span>
      <span className="text-[17px] font-semibold tracking-tight text-ink transition-transform duration-300 ease-precise group-hover:[transform:translateZ(8px)]">
        {brand.wordmark}
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change + lock scroll while open.
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-30 transition-all duration-300 ease-precise",
          scrolled
            ? "border-b border-line-strong bg-bg/70 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="pp-container flex h-16 items-center justify-between gap-4">
          <Wordmark />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm transition-colors duration-200",
                  isActive(link.href) ? "text-ink" : "text-ink-dim hover:text-ink",
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <Button href="/contact" icon="arrow">
                Request demo
              </Button>
            </div>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="rounded-md p-2 text-ink-dim transition-colors hover:bg-white/5 hover:text-ink lg:hidden"
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </>
  );
}
