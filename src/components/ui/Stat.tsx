import { cn } from "@/lib/utils";

/** A value + label pair, rendered with tabular monospaced figures. */
export function Stat({
  value,
  label,
  className,
}: {
  value: React.ReactNode;
  label: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="font-mono text-2xl font-semibold tracking-tight text-ink tnum sm:text-3xl">
        {value}
      </span>
      <span className="text-xs uppercase tracking-wider text-ink-faint">{label}</span>
    </div>
  );
}
