import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Use the more opaque, raised surface variant. */
  raised?: boolean;
  /** Render the instrument-style corner ticks. */
  ticks?: boolean;
}

/**
 * The floating "control-room" surface used everywhere — glassy, hairline
 * bordered, soft deep shadow. Purely presentational; compose freely.
 */
export const Panel = forwardRef<HTMLDivElement, PanelProps>(function Panel(
  { raised, ticks, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        raised ? "pp-panel-raised" : "pp-panel",
        ticks && "pp-ticks",
        "shadow-panel",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});
