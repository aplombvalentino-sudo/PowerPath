"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/config/mockData";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { TextField, TextAreaField } from "@/components/ui/Field";
import { useReducedMotion } from "@/lib/hooks";
import { easePrecise } from "@/lib/motion";

const MEMO_PROJECT = projects.find((p) => p.id === "PJM-4821") ?? projects[0];

type StatusKind = "saved" | "export" | null;

export function MemoEditor() {
  const reduced = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [title, setTitle] = useState(
    `Time-to-power memo — ${MEMO_PROJECT.name}`,
  );
  const [assumptions, setAssumptions] = useState(
    "Underwrite to the P70 energization window (Q1 2029), not the filed 2027 COD. Assumes the 500 kV network upgrade clears facilities study on the current cluster cadence and no upstream restudy is triggered.",
  );
  const [risks, setRisks] = useState(
    "Primary risk is restudy exposure from upstream withdrawals shifting the window toward P90 (Q3 2030). Large network-upgrade cost allocation remains unresolved; queue position 184 sits inside a congested cluster.",
  );
  const [alternatives, setAlternatives] = useState(
    "If the load date holds firm, pair grid-only with phased energization to pull first tranche ~14 months forward, or stage an off-grid bridge to decouple initial ramp from the queue. Grid+storage firms deliverability in the constrained zone.",
  );

  const [status, setStatus] = useState<StatusKind>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const flash = (kind: Exclude<StatusKind, null>) => {
    setStatus(kind);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(null), 3200);
  };

  // ---------------------------------------------------------------------------
  // INTEGRATION POINTS — in production these handlers persist the memo to the
  // workspace API and enqueue a server-rendered PDF export. Here they only
  // update transient UI state; no network is contacted.
  // ---------------------------------------------------------------------------
  const handleSave = () => flash("saved");
  const handleExport = () => flash("export");

  return (
    <div className="grid gap-5 lg:grid-cols-[auto_1fr]">
      {/* Meta rail */}
      <aside className="flex flex-row flex-wrap gap-x-6 gap-y-3 rounded-xl border border-line-strong bg-white/[0.015] p-4 lg:w-44 lg:flex-col lg:gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            Project
          </span>
          <span className="text-[13px] font-medium text-ink">
            {MEMO_PROJECT.name}
          </span>
          <span className="font-mono text-2xs text-ink-faint">{MEMO_PROJECT.id}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            Author
          </span>
          <span className="text-[13px] text-ink-dim">A. Developer</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            Version
          </span>
          <span className="font-mono text-[13px] text-ink-dim tnum">v0.3</span>
        </div>
        <div className="flex flex-col items-start gap-1">
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            Status
          </span>
          <Chip tone="amber">Draft</Chip>
        </div>
      </aside>

      {/* Editor */}
      <div className="flex flex-col gap-4">
        <TextField
          id="memo-title"
          label="Title"
          value={title}
          onChange={setTitle}
        />
        <TextAreaField
          id="memo-assumptions"
          label="Assumptions"
          value={assumptions}
          onChange={setAssumptions}
          rows={3}
        />
        <TextAreaField
          id="memo-risks"
          label="Risk summary"
          value={risks}
          onChange={setRisks}
          rows={3}
        />
        <TextAreaField
          id="memo-alternatives"
          label="Alternative options"
          value={alternatives}
          onChange={setAlternatives}
          rows={3}
        />

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <Button onClick={handleSave}>Save</Button>
          <Button variant="ghost" icon="external" onClick={handleExport}>
            Export PDF
          </Button>

          <div className="ml-auto min-h-[1.5rem]" aria-live="polite" role="status">
            <AnimatePresence mode="wait">
              {status && (
                <motion.span
                  key={status}
                  initial={reduced ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: easePrecise }}
                  className="inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-wider text-cyan"
                >
                  <Icon name="check" size={13} />
                  {status === "saved"
                    ? "Draft saved"
                    : "Export queued — PDF will download in production"}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
