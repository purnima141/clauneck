"use client";

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { SERVICE_PILLARS } from "@/data/agency-data";

interface InquiryValues {
  pillars: string[];
  engagement: string;
  timeline: string;
  fullName: string;
  workEmail: string;
  company: string;
  goal: string;
}

interface InquiryErrors {
  pillars?: string;
  fullName?: string;
  workEmail?: string;
  company?: string;
  goal?: string;
}

const INITIAL_VALUES: InquiryValues = {
  pillars: ["Digital Growth Partner"],
  engagement: "Dedicated Digital Growth Partner Pod",
  timeline: "Immediate (Next 2–4 Weeks)",
  fullName: "",
  workEmail: "",
  company: "",
  goal: "",
};

const ENGAGEMENT_MODELS = [
  "Dedicated Digital Growth Partner Pod",
  "Fixed-Scope Launch (Website / App / Brand)",
  "Performance Marketing & SEO/AEO Retainer",
];

const TIMELINES = [
  "Immediate (Next 2–4 Weeks)",
  "This Quarter (1–3 Months)",
  "Exploratory Growth Audit",
];

export function MultiStepInquiry() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [values, setValues] = useState<InquiryValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  function togglePillar(title: string) {
    setValues((prev) => {
      const exists = prev.pillars.includes(title);
      const nextPillars = exists
        ? prev.pillars.filter((item) => item !== title)
        : [...prev.pillars, title];
      return { ...prev, pillars: nextPillars };
    });
    setErrors((prev) => ({ ...prev, pillars: undefined }));
  }

  function handleNextStep() {
    if (step === 1) {
      if (values.pillars.length === 0) {
        setErrors({ pillars: "Select at least one service pillar to continue." });
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      setStep(3);
    }
  }

  function validateFinalStep(): InquiryErrors {
    const nextErrors: InquiryErrors = {};
    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = "Enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.workEmail.trim())) {
      nextErrors.workEmail = "Enter a valid work email address.";
    }
    if (values.company.trim().length < 2) {
      nextErrors.company = "Enter your company or brand name.";
    }
    if (values.goal.trim().length < 15) {
      nextErrors.goal = "Share at least 15 characters on your growth goal.";
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const finalErrors = validateFinalStep();
    setErrors(finalErrors);
    if (Object.keys(finalErrors).length > 0) return;

    const code = `CLN-GP-${Math.abs(
      values.workEmail
        .split("")
        .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 90000, 10000)
    )}`;
    setSubmittedId(code);
  }

  if (submittedId) {
    return (
      <div className="glass-surface rounded-3xl border border-emerald-accent/40 p-6 sm:p-8">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-accent/15 text-emerald-accent">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-primary">
          Growth Strategy Brief Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-secondary">
          Thank you, <span className="font-semibold text-primary">{values.fullName}</span>.
          Our Digital Growth Partner lead will review your focus across{" "}
          <span className="text-primary">{values.pillars.join(", ")}</span> and reach out
          to <span className="font-mono text-xs text-cyan-accent">{values.workEmail}</span>{" "}
          within 1 business day.
        </p>
        <div className="mt-5 space-y-1.5 rounded-2xl border border-hairline bg-canvas/85 p-4 font-mono text-xs text-secondary">
          <div>
            BRIEF ID: <span className="text-primary">{submittedId}</span>
          </div>
          <div>
            MODEL: <span className="text-primary">{values.engagement}</span>
          </div>
          <div>
            TIMELINE: <span className="text-primary">{values.timeline}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setValues(INITIAL_VALUES);
            setErrors({});
            setStep(1);
            setSubmittedId(null);
          }}
          className="mt-6 rounded-xl border border-hairline-strong px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-elevated"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-surface rounded-3xl border border-hairline p-6 sm:p-8"
    >
      {/* Stepper Header */}
      <div className="flex items-center justify-between border-b border-hairline pb-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-accent">
            Step 0{step} / 03
          </span>
          <h3 className="mt-1 text-lg font-bold text-primary">
            {step === 1 && "Select Your Growth Pillars"}
            {step === 2 && "Engagement Model & Timeline"}
            {step === 3 && "Your Contact & Growth Objectives"}
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`h-1.5 w-7 rounded-full transition-colors ${
                idx <= step ? "spectrum-gradient-bg" : "bg-hairline-strong"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: Select Pillars */}
      {step === 1 && (
        <div className="mt-6">
          <p className="text-xs text-secondary">
            Choose one or multiple pillars to bundle under your growth roadmap:
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {SERVICE_PILLARS.map((pillar) => {
              const selected = values.pillars.includes(pillar.title);
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => togglePillar(pillar.title)}
                  className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? "border-cyan-accent bg-cyan-accent/10 text-primary"
                      : "border-hairline bg-canvas/75 text-secondary hover:border-hairline-strong hover:text-primary"
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold">{pillar.shortTitle}</div>
                    <div className="mt-1 text-[11px] text-muted">
                      {pillar.kpiHighlight} · {pillar.kpiLabel}
                    </div>
                  </div>
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      selected
                        ? "border-cyan-accent bg-cyan-accent text-zinc-950"
                        : "border-hairline-strong"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
          {errors.pillars && (
            <p className="mt-3 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.pillars}
            </p>
          )}
        </div>
      )}

      {/* Step 2: Engagement & Timeline */}
      {step === 2 && (
        <div className="mt-6 space-y-5">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-secondary">
              Preferred Engagement Model
            </div>
            <div className="mt-2.5 space-y-2.5">
              {ENGAGEMENT_MODELS.map((model) => {
                const active = values.engagement === model;
                return (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setValues((prev) => ({ ...prev, engagement: model }))}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                      active
                        ? "border-cyan-accent bg-cyan-accent/10 font-medium text-primary"
                        : "border-hairline bg-canvas/75 text-secondary hover:border-hairline-strong"
                    }`}
                  >
                    <span>{model}</span>
                    {active && <Check className="h-4 w-4 text-cyan-accent" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-secondary">
              Target Kickoff Window
            </div>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {TIMELINES.map((item) => {
                const active = values.timeline === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setValues((prev) => ({ ...prev, timeline: item }))}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors ${
                      active
                        ? "border-indigo-accent bg-indigo-accent/15 font-medium text-primary"
                        : "border-hairline bg-canvas/75 text-secondary hover:border-hairline-strong"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Contact Details */}
      {step === 3 && (
        <div className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inquiry-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-secondary"
              >
                Full Name *
              </label>
              <input
                id="inquiry-name"
                type="text"
                placeholder="Rohan Patel"
                value={values.fullName}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, fullName: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-cyan-accent focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiry-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-secondary"
              >
                Work Email *
              </label>
              <input
                id="inquiry-email"
                type="email"
                placeholder="founder@company.com"
                value={values.workEmail}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, workEmail: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-cyan-accent focus:outline-none"
              />
              {errors.workEmail && (
                <p className="mt-1 text-xs text-rose-400">{errors.workEmail}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="inquiry-company"
              className="block font-mono text-[11px] uppercase tracking-wider text-secondary"
            >
              Company / Brand *
            </label>
            <input
              id="inquiry-company"
              type="text"
              placeholder="Clauneck Partner Brand"
              value={values.company}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, company: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-cyan-accent focus:outline-none"
            />
            {errors.company && (
              <p className="mt-1 text-xs text-rose-400">{errors.company}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-goal"
              className="block font-mono text-[11px] uppercase tracking-wider text-secondary"
            >
              Primary Growth Objective *
            </label>
            <textarea
              id="inquiry-goal"
              rows={3}
              placeholder="Tell us about your current website/app bottlenecks, brand goals, or pipeline targets..."
              value={values.goal}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, goal: e.target.value }))
              }
              className="mt-1.5 w-full resize-y rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-cyan-accent focus:outline-none"
            />
            {errors.goal && (
              <p className="mt-1 text-xs text-rose-400">{errors.goal}</p>
            )}
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
        <div className="flex items-center gap-2 text-xs text-muted">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step === 3 ? 2 : 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline px-3 py-2 text-xs font-medium text-secondary hover:border-hairline-strong hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
          ) : (
            <span className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-cyan-accent" />
              NDA &amp; IP protected from day one
            </span>
          )}
        </div>

        {step < 3 ? (
          <button
            type="button"
            onClick={handleNextStep}
            className="spectrum-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-transform hover:scale-[1.02]"
          >
            Continue
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="submit"
            className="spectrum-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-transform hover:scale-[1.02]"
          >
            Book a Growth Strategy Call
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </form>
  );
}
