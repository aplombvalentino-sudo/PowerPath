"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "ghost";

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  /** Optional trailing icon (e.g. an arrow). */
  icon?: IconName;
  size?: "md" | "lg";
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

interface ButtonAsLink extends BaseProps {
  href: string;
}

type Props = ButtonAsButton | ButtonAsLink;

const sizeClasses = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-[15px]",
} as const;

/**
 * The site's only button. Renders as a Next `Link` when `href` is provided,
 * otherwise a native button. Hover lift + glow live in CSS (.pp-btn-*) while
 * Framer Motion handles the tactile press scale.
 */
export const Button = forwardRef<HTMLAnchorElement | HTMLButtonElement, Props>(
  function Button(props, ref) {
    const { variant = "primary", children, className, icon, size = "md" } = props;
    const classes = cn(
      "pp-btn",
      variant === "primary" ? "pp-btn-primary" : "pp-btn-ghost",
      sizeClasses[size],
      "disabled:cursor-not-allowed disabled:opacity-50",
      className,
    );

    const inner = (
      <>
        <span>{children}</span>
        {icon && <Icon name={icon} size={16} className="transition-transform group-hover:translate-x-0.5" />}
      </>
    );

    if ("href" in props && props.href) {
      return (
        <motion.div whileTap={{ scale: 0.97 }} className="inline-flex">
          <Link
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={props.href}
            className={cn("group", classes)}
          >
            {inner}
          </Link>
        </motion.div>
      );
    }

    const { onClick, type = "button", disabled } = props as ButtonAsButton;
    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        whileTap={{ scale: disabled ? 1 : 0.97 }}
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={cn("group", classes)}
      >
        {inner}
      </motion.button>
    );
  },
);
