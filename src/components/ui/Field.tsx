"use client";

import { type ReactNode, type ChangeEvent } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

/* -------------------------------------------------------------------------- */
/* Field wrapper                                                              */
/* -------------------------------------------------------------------------- */
interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export function Field({ id, label, error, hint, required, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={id} className="pp-label">
        {label}
        {required && <span className="ml-0.5 text-cyan">*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-[#f08a8a]">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-faint">{hint}</p>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Controlled inputs                                                          */
/* -------------------------------------------------------------------------- */
/** The convenience inputs render their own control as `children`, so consumers
 *  pass everything *except* children. */
type FieldShell = Omit<FieldProps, "children">;

interface TextFieldProps extends FieldShell {
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel" | "number";
  placeholder?: string;
}

export function TextField({ value, onChange, type = "text", placeholder, ...field }: TextFieldProps) {
  return (
    <Field {...field}>
      <input
        id={field.id}
        name={field.id}
        type={type}
        value={value}
        placeholder={placeholder}
        required={field.required}
        aria-invalid={!!field.error}
        aria-describedby={field.error ? `${field.id}-error` : undefined}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        className="pp-input"
      />
    </Field>
  );
}

interface TextAreaFieldProps extends FieldShell {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export function TextAreaField({ value, onChange, placeholder, rows = 4, ...field }: TextAreaFieldProps) {
  return (
    <Field {...field}>
      <textarea
        id={field.id}
        name={field.id}
        value={value}
        rows={rows}
        placeholder={placeholder}
        required={field.required}
        aria-invalid={!!field.error}
        aria-describedby={field.error ? `${field.id}-error` : undefined}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        className="pp-input resize-none"
      />
    </Field>
  );
}

interface SelectFieldProps extends FieldShell {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function SelectField({ value, onChange, options, placeholder, ...field }: SelectFieldProps) {
  return (
    <Field {...field}>
      <div className="relative">
        <select
          id={field.id}
          name={field.id}
          value={value}
          required={field.required}
          aria-invalid={!!field.error}
          aria-describedby={field.error ? `${field.id}-error` : undefined}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => onChange(e.target.value)}
          className="pp-input appearance-none pr-9 [&>option]:bg-bg-raised [&>option]:text-ink"
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon
          name="arrowDown"
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint"
        />
      </div>
    </Field>
  );
}

/* -------------------------------------------------------------------------- */
/* Chip toggle (multi-select)                                                 */
/* -------------------------------------------------------------------------- */
export function ChipToggle({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200 ease-precise",
        active
          ? "border-cyan/60 bg-cyan-soft text-ink shadow-glow-cyan-sm"
          : "border-line-strong text-ink-dim hover:border-cyan/30 hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
