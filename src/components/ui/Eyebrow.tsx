import { cn } from "@/lib/utils";

/** The small monospaced kicker label above section headings. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("pp-eyebrow", className)}>
      <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-cyan shadow-glow-cyan-sm" />
      {children}
    </span>
  );
}
