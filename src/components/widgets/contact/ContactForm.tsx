"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Icon } from "@/components/ui/Icon";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Field, TextField, TextAreaField, SelectField, ChipToggle } from "@/components/ui/Field";
import { REGIONS, type Region } from "@/config/mockData";
import { easePrecise } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Domain types                                                               */
/* -------------------------------------------------------------------------- */

const PROJECT_TYPES = [
  "Data center",
  "Renewables",
  "Storage",
  "Industrial load",
  "Other",
] as const;
type ProjectType = (typeof PROJECT_TYPES)[number];

const TIME_HORIZONS = [
  "Within 12 months",
  "1-2 years",
  "2-4 years",
  "4+ years",
] as const;
type TimeHorizon = (typeof TIME_HORIZONS)[number];

/** The typed payload handed to the integration point on submit. */
export interface DemoRequest {
  name: string;
  company: string;
  role: string;
  email: string;
  projectTypes: ProjectType[];
  regions: Region[];
  powerNeedMw: string;
  timeHorizon: TimeHorizon | "";
  message: string;
}

/** Mutable form state mirrors the payload exactly. */
type FormState = DemoRequest;

/** Errors are keyed by the fields we validate. */
type FormErrors = Partial<Record<"name" | "company" | "role" | "email" | "projectTypes", string>>;

type Phase = "idle" | "submitting" | "success" | "error";

const INITIAL_STATE: FormState = {
  name: "",
  company: "",
  role: "",
  email: "",
  projectTypes: [],
  regions: [],
  powerNeedMw: "",
  timeHorizon: "",
  message: "",
};

/* -------------------------------------------------------------------------- */
/* Validation                                                                 */
/* -------------------------------------------------------------------------- */

// Sane, deliberately non-exhaustive email check (local@domain.tld).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(state: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!state.name.trim()) errors.name = "Your name is required.";
  if (!state.company.trim()) errors.company = "Company is required.";
  if (!state.role.trim()) errors.role = "Role is required.";
  if (!state.email.trim()) {
    errors.email = "Work email is required.";
  } else if (!EMAIL_RE.test(state.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (state.projectTypes.length === 0) {
    errors.projectTypes = "Select at least one project type.";
  }
  return errors;
}

/* -------------------------------------------------------------------------- */
/* Integration point                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Submit a demo request.
 *
 * Delivers the request to our inbox via Web3Forms (https://web3forms.com) — a
 * form-to-email service that needs no backend. The destination address is the
 * one the access key was created with; the key is public by design, so it is
 * read from the NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY env var (set it in .env.local
 * for local dev and in your host's env vars for production).
 *
 * Any non-success response is thrown so the UI shows its error/retry state.
 */
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

async function submitDemoRequest(payload: DemoRequest): Promise<void> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    // Fail loudly rather than silently dropping a lead.
    // eslint-disable-next-line no-console
    console.error(
      "[Powerpath] NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set — demo requests cannot be delivered. Add it to .env.local (and your host's env vars).",
    );
    throw new Error("Email delivery is not configured.");
  }

  // Web3Forms emails every key/value pair, so we send readable labels.
  const body = {
    access_key: accessKey,
    subject: `New Powerpath demo request — ${payload.company || payload.name || "Website"}`,
    from_name: "Powerpath website",
    replyto: payload.email,
    Name: payload.name,
    Company: payload.company,
    Role: payload.role,
    Email: payload.email,
    "Project types": payload.projectTypes.join(", ") || "—",
    "Markets of interest": payload.regions.join(", ") || "—",
    "Power need (MW)": payload.powerNeedMw.trim() || "—",
    "Time horizon": payload.timeHorizon || "—",
    Message: payload.message.trim() || "—",
  };

  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  const data: { success?: boolean; message?: string } = await res
    .json()
    .catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || `Submission failed (${res.status}).`);
  }
}

/* -------------------------------------------------------------------------- */
/* Spinner                                                                    */
/* -------------------------------------------------------------------------- */

function Spinner() {
  return (
    <span
      aria-hidden
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#021018]/30 border-t-[#021018]"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Summary helpers (used by the success view)                                 */
/* -------------------------------------------------------------------------- */

function summaryRows(state: FormState): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = [
    { label: "Name", value: state.name.trim() },
    { label: "Company", value: state.company.trim() },
    { label: "Role", value: state.role.trim() },
    { label: "Email", value: state.email.trim() },
    { label: "Project types", value: state.projectTypes.join(", ") },
  ];
  if (state.regions.length > 0) {
    rows.push({ label: "Regions", value: state.regions.join(", ") });
  }
  if (state.powerNeedMw.trim()) {
    rows.push({ label: "Power need", value: `${state.powerNeedMw.trim()} MW` });
  }
  if (state.timeHorizon) {
    rows.push({ label: "Time horizon", value: state.timeHorizon });
  }
  return rows;
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export function ContactForm() {
  const [state, setState] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [phase, setPhase] = useState<Phase>("idle");
  /** Snapshot of the submitted request, echoed back in the success view. */
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  /** Patch a text/select field and clear its error as the user edits. */
  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof FormErrors];
        return next;
      });
    }
  }

  function toggleProjectType(type: ProjectType) {
    setState((prev) => {
      const active = prev.projectTypes.includes(type);
      return {
        ...prev,
        projectTypes: active
          ? prev.projectTypes.filter((t) => t !== type)
          : [...prev.projectTypes, type],
      };
    });
    // As soon as one is selected, drop the requirement error.
    setErrors((prev) => {
      if (!prev.projectTypes) return prev;
      const next = { ...prev };
      delete next.projectTypes;
      return next;
    });
  }

  function toggleRegion(region: Region) {
    setState((prev) => {
      const active = prev.regions.includes(region);
      return {
        ...prev,
        regions: active
          ? prev.regions.filter((r) => r !== region)
          : [...prev.regions, region],
      };
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(state);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setPhase("submitting");
    const payload: DemoRequest = { ...state };
    try {
      await submitDemoRequest(payload);
      setSubmitted(payload);
      setPhase("success");
    } catch {
      setPhase("error");
    }
  }

  function resetAll() {
    setState(INITIAL_STATE);
    setErrors({});
    setSubmitted(null);
    setPhase("idle");
  }

  /* ---------------------------------------------------------------------- */
  /* Success view                                                           */
  /* ---------------------------------------------------------------------- */
  if (phase === "success" && submitted) {
    return (
      <Panel ticks className="p-7 sm:p-9">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easePrecise }}
          className="flex flex-col gap-6"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cyan-soft text-cyan ring-1 ring-inset ring-cyan/30 shadow-glow-cyan-sm">
            <Icon name="check" size={24} />
          </span>
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold tracking-tightest text-ink">
              Thank you &mdash; we&rsquo;ll be in touch shortly.
            </h2>
            <p className="text-sm leading-relaxed text-ink-dim">
              A solutions engineer will reach out to schedule a working session on
              your markets. Here&rsquo;s what we received.
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line-strong bg-line sm:grid-cols-2">
            {summaryRows(submitted).map((row) => (
              <div key={row.label} className="flex flex-col gap-1 bg-bg-raised/80 px-4 py-3">
                <dt className="font-mono text-2xs uppercase tracking-eyebrow text-ink-faint">
                  {row.label}
                </dt>
                <dd className="break-words text-sm text-ink tnum">{row.value}</dd>
              </div>
            ))}
          </dl>

          {submitted.message.trim() && (
            <div className="flex flex-col gap-1.5 rounded-xl border border-line-strong bg-bg-raised/60 px-4 py-3">
              <span className="font-mono text-2xs uppercase tracking-eyebrow text-ink-faint">
                Notes
              </span>
              <p className="text-sm leading-relaxed text-ink-dim">{submitted.message.trim()}</p>
            </div>
          )}

          <div>
            <Button onClick={resetAll} variant="ghost" icon="arrow">
              Submit another request
            </Button>
          </div>
        </motion.div>
      </Panel>
    );
  }

  /* ---------------------------------------------------------------------- */
  /* Form (idle / submitting / error share the form; error adds a banner)   */
  /* ---------------------------------------------------------------------- */
  const submitting = phase === "submitting";

  return (
    <Panel ticks className="p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-2">
        <Eyebrow>Request access</Eyebrow>
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          Tell us about your project
        </h2>
        <p className="text-sm leading-relaxed text-ink-dim">
          Share a few details and we&rsquo;ll scope a demo on your markets. Fields
          marked <span className="text-cyan">*</span> are required.
        </p>
      </div>

      {phase === "error" && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-magenta/40 bg-magenta/10 px-4 py-3"
        >
          <span className="mt-0.5 shrink-0 text-magenta">
            <Icon name="close" size={18} />
          </span>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-ink">
              We couldn&rsquo;t submit your request. Please check your details and try
              again, or email us directly.
            </p>
            <div>
              <Button onClick={() => setPhase("idle")} variant="ghost" icon="arrow">
                Retry
              </Button>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="name"
            label="Full name"
            required
            value={state.name}
            onChange={(v) => update("name", v)}
            placeholder="Dana Okafor"
            error={errors.name}
          />
          <TextField
            id="company"
            label="Company"
            required
            value={state.company}
            onChange={(v) => update("company", v)}
            placeholder="Acme Infrastructure"
            error={errors.company}
          />
          <TextField
            id="role"
            label="Role"
            required
            value={state.role}
            onChange={(v) => update("role", v)}
            placeholder="Head of Site Selection"
            error={errors.role}
          />
          <TextField
            id="email"
            label="Work email"
            type="email"
            required
            value={state.email}
            onChange={(v) => update("email", v)}
            placeholder="dana@company.com"
            error={errors.email}
          />
        </div>

        <Field
          id="projectTypes"
          label="Project type(s)"
          required
          error={errors.projectTypes}
          hint="Select all that apply."
        >
          <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Project types">
            {PROJECT_TYPES.map((type) => (
              <ChipToggle
                key={type}
                active={state.projectTypes.includes(type)}
                onClick={() => toggleProjectType(type)}
              >
                {type}
              </ChipToggle>
            ))}
          </div>
        </Field>

        <Field
          id="regions"
          label="Markets of interest"
          hint="Optional — pick the ISOs / RTOs you're working."
        >
          <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Markets of interest">
            {REGIONS.map((region) => (
              <ChipToggle
                key={region}
                active={state.regions.includes(region)}
                onClick={() => toggleRegion(region)}
              >
                {region}
              </ChipToggle>
            ))}
          </div>
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="powerNeedMw"
            label="Power need (MW)"
            type="number"
            value={state.powerNeedMw}
            onChange={(v) => update("powerNeedMw", v)}
            placeholder="500"
            hint="Approximate peak load or capacity."
          />
          <SelectField
            id="timeHorizon"
            label="Target time horizon"
            value={state.timeHorizon}
            onChange={(v) => update("timeHorizon", v as TimeHorizon)}
            placeholder="Select a horizon"
            options={TIME_HORIZONS.map((h) => ({ value: h, label: h }))}
          />
        </div>

        <TextAreaField
          id="message"
          label="Anything else?"
          rows={4}
          value={state.message}
          onChange={(v) => update("message", v)}
          placeholder="Sites under evaluation, load dates, diligence timelines, or specific questions."
        />

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" size="lg" disabled={submitting} className={cn(submitting && "pointer-events-none")}>
            {submitting ? (
              <span className="inline-flex items-center gap-2">
                <Spinner />
                Submitting&hellip;
              </span>
            ) : (
              "Request demo"
            )}
          </Button>
          <Chip tone="muted" className="self-start sm:self-auto">
            <Icon name="shield" size={13} />
            We never share your details
          </Chip>
        </div>
      </form>
    </Panel>
  );
}
