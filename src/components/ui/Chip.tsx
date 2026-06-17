import { cn } from "@/lib/utils";

type Tone = "default" | "cyan" | "magenta" | "amber" | "muted";

const toneClasses: Record<Tone, string> = {
  default: "text-ink-dim",
  cyan: "text-cyan border-cyan/40",
  magenta: "text-magenta border-magenta/40",
  amber: "text-amber border-amber/40",
  muted: "text-ink-faint",
};

/** Small monospaced status/label chip used in tables, cards and headers. */
export function Chip({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return <span className={cn("pp-chip", toneClasses[tone], className)}>{children}</span>;
}
