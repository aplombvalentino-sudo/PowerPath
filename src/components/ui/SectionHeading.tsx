import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Constrain the description width for readability. */
  maxWidthClass?: string;
}

/** Consistent eyebrow + title + description block used to open most sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  maxWidthClass = "max-w-2xl",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-balance text-3xl font-semibold tracking-tightest text-ink sm:text-[2.6rem]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-balance text-[15px] leading-relaxed text-ink-dim sm:text-base",
            maxWidthClass,
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
