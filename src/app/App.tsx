import { useState, useEffect, useRef } from "react";

type Screen = "signup" | "login" | "agent" | "summary" | "handoff";
type UserType = "new" | "returning";

// ─── Shared wordmark ───────────────────────────────────────────────────────────

function Wordmark({ size = 22 }: { size?: number }) {
  return (
    <span style={{ fontSize: size, fontWeight: 600, color: "#1A1A1A", letterSpacing: "-0.02em", fontFamily: "Inter, sans-serif" }}>
      Sage
    </span>
  );
}

// ─── Screen 1 & 2 — Auth ──────────────────────────────────────────────────────

function AuthScreen({
  mode,
  onSwitch,
  onSubmit,
}: {
  mode: "signup" | "login";
  onSwitch: () => void;
  onSubmit: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isSignup = mode === "signup";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#FAFAF8", fontFamily: "Inter, sans-serif" }}>
      <div className="px-8 pt-7">
        <Wordmark />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-16">
        <div className="w-full" style={{ maxWidth: 400 }}>
          <h1 style={{ fontSize: 42, fontWeight: 600, color: "#1A1A1A", lineHeight: 1.15, marginBottom: 12, letterSpacing: "-0.025em" }}>
            {isSignup ? "Your taxes, handled." : "Welcome back."}
          </h1>
          <p style={{ fontSize: 18, color: "#6B6B6B", lineHeight: 1.55, marginBottom: 48, maxWidth: 420 }}>
            {isSignup
              ? "Answer a few questions. Upload your docs. Sage does the rest."
              : "Pick up where you left off."}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%", height: 48, border: "1px solid #E8E8E4", borderRadius: 8,
                padding: "0 16px", fontSize: 15, color: "#1A1A1A", background: "#FFFFFF",
                outline: "none", boxSizing: "border-box", fontFamily: "Inter, sans-serif",
              }}
            />
            <div style={{ position: "relative" }}>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%", height: 48, border: "1px solid #E8E8E4", borderRadius: 8,
                  padding: "0 16px", fontSize: 15, color: "#1A1A1A", background: "#FFFFFF",
                  outline: "none", boxSizing: "border-box", fontFamily: "Inter, sans-serif",
                }}
              />
              {!isSignup && (
                <a href="#" style={{ position: "absolute", right: 0, bottom: -24, fontSize: 13, color: "#5C7A6A", textDecoration: "none" }}>
                  Forgot password?
                </a>
              )}
            </div>
          </div>
          <button
            onClick={onSubmit}
            style={{
              width: "100%", height: 48, background: "#5C7A6A", color: "#FFFFFF",
              border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600,
              marginTop: isSignup ? 20 : 36, cursor: "pointer", fontFamily: "Inter, sans-serif",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            {isSignup ? "Create Account" : "Log In"}
          </button>
          <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "#6B6B6B" }}>
            {isSignup ? "Already have an account? " : "Don't have an account? "}
            <button
              onClick={onSwitch}
              style={{ color: "#5C7A6A", textDecoration: "underline", background: "none", border: "none", cursor: "pointer", fontSize: 14, fontFamily: "Inter, sans-serif" }}
            >
              {isSignup ? "Log in" : "Sign up"}
            </button>
          </p>
        </div>
      </div>
      <div style={{ textAlign: "center", paddingBottom: 28, fontSize: 13, color: "#9B9B9B", fontFamily: "Inter, sans-serif" }}>
        Your data is encrypted and never sold.
      </div>
    </div>
  );
}

// ─── Progress dots ─────────────────────────────────────────────────────────────

const STEPS = ["Profile", "Income", "Life Events", "Documents", "Review"];

function ProgressDots({ activeIndex }: { activeIndex: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {STEPS.map((label, i) => (
        <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <div style={{
              width: 8, height: 8, borderRadius: "50%",
              background: i <= activeIndex ? "#5C7A6A" : "#E8E8E4",
              transition: "background 0.3s",
            }} />
            <span style={{ fontSize: 10, color: i <= activeIndex ? "#5C7A6A" : "#9B9B9B", whiteSpace: "nowrap", fontFamily: "Inter, sans-serif" }}>
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && <div style={{ width: 20, height: 1, background: "#E8E8E4", marginBottom: 14 }} />}
        </div>
      ))}
    </div>
  );
}

function TopBar({ activeStep, userName }: { activeStep: number; userName: string }) {
  const initials = userName.slice(0, 1).toUpperCase();
  return (
    <div style={{
      height: 52, borderBottom: "1px solid #E8E8E4", display: "flex", alignItems: "center",
      justifyContent: "space-between", padding: "0 24px", background: "#FFFFFF", flexShrink: 0,
    }}>
      <Wordmark size={18} />
      <ProgressDots activeIndex={activeStep} />
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 28, height: 28, borderRadius: "50%", background: "#5C7A6A", color: "#FFFFFF",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, fontWeight: 600, fontFamily: "Inter, sans-serif",
        }}>
          {initials}
        </div>
        <span style={{ fontSize: 14, color: "#1A1A1A", fontFamily: "Inter, sans-serif" }}>{userName}</span>
      </div>
    </div>
  );
}

// ─── Form types ────────────────────────────────────────────────────────────────

interface FormState {
  // Personal (from W2)
  firstName: string;
  lastName: string;
  address: string;
  // Filing (from Q1)
  filingStatus: string;
  filingStatusPending?: boolean; // returning user: yellow indicator until confirmed
  // Income (from W2)
  employmentType: string;
  employerName: string;
  wages: string;
  federalTaxWithheld: string;
  stateTaxWithheld: string;
  // Additional income (from Q2)
  cryptoChecked: boolean;
  freelanceChecked: boolean;
  investmentsChecked: boolean; // "Stocks" in UI
  rentalChecked: boolean;
  // Life events (from Q3)
  boughtHome: boolean;
  gotMarried: boolean;
  hadChild: boolean;
  changedJobs: boolean;
  studentLoan: boolean;
  charitableDonations: boolean;
  // Documents
  w2Status: "empty" | "uploaded" | "verified";
  b1099Status: "empty" | "uploaded" | "verified";
  nec1099Status: "empty" | "uploaded" | "verified";
  // Flow completion flags (for confidence score)
  q3Answered: boolean;
  inconsistencyResolved: boolean; // true after q3_status_fix is answered (any option)
}

interface FormVisibility {
  section1: boolean;
  section2: boolean;
  section3: boolean;
  section4: boolean;
}

interface HighlightState {
  firstName: boolean;
  lastName: boolean;
  address: boolean;
  employerName: boolean;
  wages: boolean;
  federalTaxWithheld: boolean;
  stateTaxWithheld: boolean;
}

type ConfidenceLevel = "extracted" | "needs_review" | "confirmed" | "manually_updated" | "prior_year" | "updated_from_prior";
interface FieldConfidenceState {
  firstName?: ConfidenceLevel;
  lastName?: ConfidenceLevel;
  address?: ConfidenceLevel;
  employerName?: ConfidenceLevel;
  wages?: ConfidenceLevel;
  federalTaxWithheld?: ConfidenceLevel;
  stateTaxWithheld?: ConfidenceLevel;
}

// ─── Form field components ─────────────────────────────────────────────────────

function SectionHeader({ label }: { label: string }) {
  return (
    <div style={{ borderBottom: "1px solid #E8E8E4", paddingBottom: 6, marginBottom: 12, marginTop: 4 }}>
      <span style={{ fontSize: 11, fontWeight: 500, color: "#9B9B9B", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "Inter, sans-serif" }}>
        {label}
      </span>
    </div>
  );
}

function EditableField({
  label,
  value,
  onChange,
  agentFilled,
  yearLabel,
  confidence,
  confidenceCustomText,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  agentFilled?: boolean;
  yearLabel?: string;
  confidence?: ConfidenceLevel;
  confidenceCustomText?: string;
}) {
  const [userTouched, setUserTouched] = useState(false);

  const handleChange = (v: string) => {
    setUserTouched(true);
    onChange(v);
  };

  const effectiveConfidence: ConfidenceLevel | undefined = userTouched ? "manually_updated" : confidence;
  const needsReview = effectiveConfidence === "needs_review";
  const border = userTouched ? "1px solid #5C7A6A" : needsReview ? "1px solid #D97706" : "1px solid #E8E8E4";
  const bg = agentFilled && !userTouched ? "#EAF0ED" : "#F7F7F5";

  let confidenceText: string | null = null;
  let confidenceColor = "#4A7C59";
  if (effectiveConfidence === "extracted") { confidenceText = "✓ Extracted from W2"; }
  else if (effectiveConfidence === "needs_review") { confidenceText = "⚠ Needs review"; confidenceColor = "#D97706"; }
  else if (effectiveConfidence === "confirmed") { confidenceText = "✓ Confirmed by user"; }
  else if (effectiveConfidence === "manually_updated") { confidenceText = "✓ Manually updated"; }
  else if (effectiveConfidence === "prior_year") { confidenceText = "↩ From 2024 return"; confidenceColor = "#888888"; }
  else if (effectiveConfidence === "updated_from_prior") {
    confidenceText = confidenceCustomText ? `✓ Updated — ${confidenceCustomText}` : "✓ Updated";
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 11, fontWeight: 500, color: "#9B9B9B", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
        {label}
        {needsReview && (
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#D97706", display: "inline-block", flexShrink: 0 }} />
        )}
        {yearLabel && (
          <span style={{ fontSize: 10, color: "#B0B0AC", background: "#EBEBEA", borderRadius: 4, padding: "1px 5px", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
            {yearLabel}
          </span>
        )}
      </label>
      <input
        type="text"
        value={value}
        placeholder={label}
        onChange={(e) => handleChange(e.target.value)}
        style={{
          height: 36, border, borderRadius: 6, padding: "0 10px", fontSize: 15,
          color: "#1A1A1A", background: bg, fontFamily: "Inter, sans-serif",
          transition: "background 0.5s, border-color 0.2s", outline: "none", boxSizing: "border-box", width: "100%",
        }}
      />
      {confidenceText && (
        <span style={{ fontSize: 11, color: confidenceColor, fontFamily: "Inter, sans-serif", marginTop: 2 }}>
          {confidenceText}
        </span>
      )}
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  agentFilled,
  pending,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  agentFilled?: boolean;
  pending?: boolean; // yellow flag — "please confirm"
}) {
  const [userTouched, setUserTouched] = useState(false);
  const border = userTouched ? "1px solid #5C7A6A" : pending ? "1px solid #E8C84A" : "1px solid #E8E8E4";
  const bg = agentFilled && !userTouched ? "#EAF0ED" : "#F7F7F5";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 11, fontWeight: 500, color: "#9B9B9B", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
        {label}
        {pending && (
          <span title="Please confirm your filing status" style={{ display: "inline-flex", alignItems: "center", gap: 3, background: "#FEF3C7", border: "1px solid #F0DFA0", borderRadius: 4, padding: "1px 6px", fontSize: 10, color: "#92700A", fontWeight: 500, textTransform: "none", letterSpacing: 0, cursor: "default" }}>
            ⚠ Confirm
          </span>
        )}
      </label>
      <select
        value={value}
        onChange={(e) => { setUserTouched(true); onChange(e.target.value); }}
        style={{
          height: 36, border, borderRadius: 6, padding: "0 10px", fontSize: 15,
          color: "#1A1A1A", background: bg, fontFamily: "Inter, sans-serif",
          transition: "background 0.5s, border-color 0.2s", outline: "none", width: "100%",
        }}
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function CheckboxField({
  label,
  checked,
  onChange,
  highlighted,
}: {
  label: string;
  checked: boolean;
  onChange?: (v: boolean) => void;
  highlighted?: boolean;
}) {
  return (
    <label
      style={{ display: "flex", alignItems: "center", gap: 8, cursor: onChange ? "pointer" : "default", userSelect: "none" }}
      onClick={() => onChange?.(!checked)}
    >
      <div style={{
        width: 16, height: 16, borderRadius: 4,
        border: checked ? "none" : "1px solid #E8E8E4",
        background: checked ? "#5C7A6A" : (highlighted ? "#EAF0ED" : "#F7F7F5"),
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "all 0.25s",
      }}>
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span style={{ fontSize: 14, color: "#1A1A1A", fontFamily: "Inter, sans-serif" }}>{label}</span>
    </label>
  );
}

function DocStatus({ name, status }: { name: string; status: "empty" | "uploaded" | "verified" }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "8px 12px", borderRadius: 8, border: "1px solid #E8E8E4",
      background: status === "verified" ? "#F4F7F5" : "#F7F7F5",
    }}>
      <span style={{ fontSize: 14, color: "#1A1A1A", fontFamily: "Inter, sans-serif" }}>{name}</span>
      {status === "empty" && <span style={{ fontSize: 12, color: "#9B9B9B", fontFamily: "Inter, sans-serif" }}>Pending</span>}
      {status === "uploaded" && <span style={{ fontSize: 12, color: "#5C7A6A", fontFamily: "Inter, sans-serif" }}>Reading...</span>}
      {status === "verified" && (
        <span style={{ fontSize: 12, color: "#4A7C59", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path d="M1 5L4.5 8.5L11 1" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Verified
        </span>
      )}
    </div>
  );
}

// ─── Left form panel ───────────────────────────────────────────────────────────

function FormPanel({
  form,
  setForm,
  visibility,
  highlight,
  progress,
  userType,
  fieldConfidence,
}: {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  visibility: FormVisibility;
  highlight: HighlightState;
  progress: number;
  userType: UserType;
  fieldConfidence: FieldConfidenceState;
}) {
  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  return (
    <div style={{
      width: "55%", background: "#FAFAF8", padding: "40px 40px 40px 48px",
      overflowY: "auto", display: "flex", flexDirection: "column", gap: 0, boxSizing: "border-box",
    }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: "#1A1A1A", fontFamily: "Inter, sans-serif", margin: 0 }}>
          Your Tax Profile
        </h2>
        <p style={{ fontSize: 13, color: "#9B9B9B", margin: "4px 0 12px", fontFamily: "Inter, sans-serif" }}>
          Sage fills this in as you chat.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, height: 4, background: "#E8E8E4", borderRadius: 2 }}>
            <div style={{
              height: "100%", width: `${progress}%`, background: "#5C7A6A",
              borderRadius: 2, transition: "width 0.6s ease",
            }} />
          </div>
          <span style={{ fontSize: 12, color: "#9B9B9B", whiteSpace: "nowrap", fontFamily: "Inter, sans-serif" }}>
            {progress}% complete
          </span>
        </div>
      </div>

      {/* Section 1 — Personal Info */}
      {visibility.section1 && (
        <div style={{ marginBottom: 24 }}>
          <SectionHeader label="Personal Info" />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <EditableField label="First Name" value={form.firstName} onChange={(v) => set("firstName", v)} agentFilled={highlight.firstName || !!form.firstName} confidence={fieldConfidence.firstName} />
            <EditableField label="Last Name" value={form.lastName} onChange={(v) => set("lastName", v)} agentFilled={highlight.lastName || !!form.lastName} confidence={fieldConfidence.lastName} />
            <EditableField label="Address" value={form.address} onChange={(v) => set("address", v)} agentFilled={highlight.address || !!form.address} confidence={fieldConfidence.address} />
            <SelectField
              label="Filing Status"
              value={form.filingStatus}
              onChange={(v) => { set("filingStatus", v); set("filingStatusPending", false); }}
              options={["", "Single", "Married Filing Jointly", "Married Filing Separately", "Head of Household"]}
              pending={!!form.filingStatusPending}
            />
          </div>
        </div>
      )}

      {/* Section 2 — Income */}
      {visibility.section2 && (
        <div style={{ marginBottom: 24 }}>
          <SectionHeader label="Income" />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {/* yearLabel shows "2024" on employer/wage fields until returning user uploads 2025 W2 */}
            {(() => {
              const priorYear = userType === "returning" && form.w2Status === "empty" ? "2024" : undefined;
              return (
                <>
                  <EditableField label="Employer Name" value={form.employerName} onChange={(v) => set("employerName", v)} agentFilled={highlight.employerName || !!form.employerName} yearLabel={priorYear} confidence={fieldConfidence.employerName} confidenceCustomText={fieldConfidence.employerName === "updated_from_prior" ? "was Accenture" : undefined} />
                  <EditableField label="Wages (Box 1)" value={form.wages} onChange={(v) => set("wages", v)} agentFilled={highlight.wages || !!form.wages} yearLabel={priorYear} confidence={fieldConfidence.wages} />
                  <EditableField label="Federal Tax Withheld (Box 2)" value={form.federalTaxWithheld} onChange={(v) => set("federalTaxWithheld", v)} agentFilled={highlight.federalTaxWithheld || !!form.federalTaxWithheld} yearLabel={priorYear} confidence={fieldConfidence.federalTaxWithheld} />
                  <EditableField label="State Tax Withheld (Box 17)" value={form.stateTaxWithheld} onChange={(v) => set("stateTaxWithheld", v)} agentFilled={highlight.stateTaxWithheld || !!form.stateTaxWithheld} yearLabel={priorYear} confidence={fieldConfidence.stateTaxWithheld} />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Section 3 — Life Events */}
      {visibility.section3 && (
        <div style={{ marginBottom: 24 }}>
          <SectionHeader label="Life Events" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <CheckboxField label="Bought a Home" checked={form.boughtHome} onChange={(v) => set("boughtHome", v)} />
            <CheckboxField label="Got Married" checked={form.gotMarried} onChange={(v) => set("gotMarried", v)} />
            <CheckboxField label="Had a Child" checked={form.hadChild} onChange={(v) => set("hadChild", v)} />
            <CheckboxField label="Changed Jobs" checked={form.changedJobs} onChange={(v) => set("changedJobs", v)} />
            <CheckboxField label="Student Loan Interest" checked={form.studentLoan} onChange={(v) => set("studentLoan", v)} />
            <CheckboxField label="Charitable Donations" checked={form.charitableDonations} onChange={(v) => set("charitableDonations", v)} />
          </div>
        </div>
      )}

      {/* Section 4 — Documents */}
      {visibility.section4 && (
        <div style={{ marginBottom: 24 }}>
          <SectionHeader label="Documents" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <DocStatus name="W2" status={form.w2Status} />
            {(form.cryptoChecked || form.investmentsChecked) && (
              <DocStatus name="1099-B" status={form.b1099Status} />
            )}
            {form.freelanceChecked && (
              <DocStatus name="1099-NEC" status={form.nec1099Status} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Upload zone (Fix 2) ───────────────────────────────────────────────────────

type UploadPhase = "idle" | "loading" | "done";

function UploadZone({
  filename,
  buttonLabel = "Upload W2",
  dropText = "Drop your W2 here or click to upload",
  readingText = "Reading your W2...",
  onVerified,
}: {
  filename: string;
  buttonLabel?: string;
  dropText?: string;
  readingText?: string;
  onVerified: () => void;
}) {
  const [phase, setPhase] = useState<UploadPhase>("idle");
  const [progress, setProgress] = useState(0);

  const handleUpload = () => {
    setPhase("loading");
    setProgress(0);
    const start = Date.now();
    const duration = 2000;
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setPhase("done");
        onVerified();
      }
    };
    requestAnimationFrame(tick);
  };

  if (phase === "idle") {
    return (
      <div style={{
        border: "1.5px dashed #C8D9D2", background: "#F4F7F5", borderRadius: 8,
        padding: "20px 16px", textAlign: "center",
      }}>
        <div style={{ fontSize: 13, color: "#6B6B6B", fontFamily: "Inter, sans-serif", marginBottom: 6 }}>
          {dropText}
        </div>
        <div style={{ fontSize: 11, color: "#9B9B9B", fontFamily: "Inter, sans-serif", marginBottom: 12 }}>
          PDF, JPG, or PNG
        </div>
        <button
          onClick={handleUpload}
          style={{
            background: "#5C7A6A", color: "#FFFFFF", border: "none", borderRadius: 6,
            fontSize: 13, fontWeight: 500, padding: "7px 16px", cursor: "pointer",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {buttonLabel}
        </button>
      </div>
    );
  }

  if (phase === "loading") {
    return (
      <div style={{
        background: "#F4F7F5", border: "1px solid #E8E8E4", borderRadius: 8,
        padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 36, background: "#EAF0ED", borderRadius: 4,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
              <rect x="1" y="1" width="12" height="14" rx="2" stroke="#5C7A6A" strokeWidth="1.2" />
              <path d="M4 5h6M4 8h6M4 11h4" stroke="#5C7A6A" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 13, color: "#1A1A1A", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>{filename}</div>
            <div style={{ fontSize: 11, color: "#9B9B9B", fontFamily: "Inter, sans-serif" }}>284 KB</div>
          </div>
        </div>
        <div style={{ height: 4, background: "#E8E8E4", borderRadius: 2 }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "#5C7A6A", borderRadius: 2, transition: "width 0.1s linear" }} />
        </div>
        <div style={{ fontSize: 12, color: "#6B6B6B", fontFamily: "Inter, sans-serif" }}>{readingText}</div>
      </div>
    );
  }

  // done
  return (
    <div style={{
      background: "#F4F7F5", border: "1px solid #C8D9D2", borderRadius: 8,
      padding: "14px 16px", display: "flex", alignItems: "center", gap: 10,
    }}>
      <div style={{
        width: 32, height: 36, background: "#EAF0ED", borderRadius: 4,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
          <rect x="1" y="1" width="12" height="14" rx="2" stroke="#5C7A6A" strokeWidth="1.2" />
          <path d="M4 5h6M4 8h6M4 11h4" stroke="#5C7A6A" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
      <div>
        <div style={{ fontSize: 13, color: "#1A1A1A", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>{filename}</div>
        <div style={{ fontSize: 12, color: "#4A7C59", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Extracted successfully
        </div>
      </div>
    </div>
  );
}

// ─── Chat types ────────────────────────────────────────────────────────────────

interface ChatMessage {
  id: string;
  from: "sage" | "user";
  text: string;
  chips?: string[];
  multiSelect?: boolean; // chips are toggleable with a Done button
  doneLabel?: string;    // label for the Done button
  actionButton?: string; // renders a primary CTA button below the message
  uploadFilename?: string;
  uploadButtonLabel?: string;
  uploadDropText?: string;
  uploadReadingText?: string;
  uploadFooterLink?: string; // small text link below upload zone (e.g. "I don't have my W-2 yet")
  extractionChecklist?: Array<{ label: string; value: string; oldValue?: string; unchanged?: boolean }>; // verified rows rendered inside bubble
  predictionList?: Array<{ icon: string; name: string; description: string; verified?: boolean }>; // upcoming document prediction list
  radioOptions?: string[]; // radio button list rendered inside bubble (single-select, like chips)
  radioTooltips?: Record<string, string>; // optional [?] tooltip text keyed by option label
  checkboxOptions?: string[]; // multi-select checkbox card list rendered inside bubble
  // Inline [?] help — splits bubble text into before/term/after segments
  beforeHelp?: string;
  helpTerm?: string;
  helpText?: string;
  afterHelp?: string;
}

// ─── Bubble ────────────────────────────────────────────────────────────────────

function Bubble({
  msg,
  chipSelected,
  multiSelected,
  onChipClick,
  onMultiToggle,
  onMultiDone,
  onActionButton,
  onUploadVerified,
  onFooterLink,
  nlHighlightedChips,
}: {
  msg: ChatMessage;
  chipSelected?: string;
  multiSelected?: string[];
  onChipClick?: (chip: string) => void;
  onMultiToggle?: (chip: string) => void;
  onMultiDone?: () => void;
  onActionButton?: () => void;
  onUploadVerified?: () => void;
  onFooterLink?: () => void;
  nlHighlightedChips?: string[]; // chips currently pulsing from NL detection
}) {
  const isUser = msg.from === "user";
  const isDone = !!chipSelected || (msg.multiSelect && !!multiSelected && multiSelected.length === 0 && chipSelected !== undefined);
  const [openTooltip, setOpenTooltip] = useState<string | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: isUser ? "flex-end" : "flex-start", gap: 6 }}>
      {!isUser && (
        <span style={{ fontSize: 11, color: "#9B9B9B", fontFamily: "Inter, sans-serif" }}>Sage · just now</span>
      )}
      <div style={{
        maxWidth: "82%", padding: "14px 16px",
        borderRadius: isUser ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
        background: isUser ? "#5C7A6A" : "#F4F7F5",
        border: isUser ? "none" : "1px solid #E8E8E4",
        color: isUser ? "#FFFFFF" : "#1A1A1A",
        fontSize: 15, fontFamily: "Inter, sans-serif", lineHeight: 1.55,
      }}>
        {msg.beforeHelp !== undefined ? (
          <span>
            {msg.beforeHelp}
            <span style={{ fontWeight: 600 }}>{msg.helpTerm}</span>
            <button
              onClick={() => setHelpOpen((o) => !o)}
              style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 16, height: 16, borderRadius: "50%", border: "1px solid #AAAAAA",
                background: helpOpen ? "#E8E8E4" : "transparent", color: "#666666",
                fontSize: 10, fontWeight: 700, cursor: "pointer", verticalAlign: "middle",
                fontFamily: "Inter, sans-serif", padding: 0, lineHeight: 1, margin: "0 2px",
              }}
            >?</button>
            {msg.afterHelp}
          </span>
        ) : msg.text}
        {msg.extractionChecklist && (
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
            {msg.extractionChecklist.map((row) => {
              const checkColor = row.unchanged ? "#BBBBBB" : "#4A7C59";
              return (
                <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <svg width="14" height="12" viewBox="0 0 14 12" fill="none" style={{ flexShrink: 0 }}>
                    <path d="M1.5 6L5.5 10L12.5 1.5" stroke={checkColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span style={{ fontSize: 14, color: "#1A1A1A", fontFamily: "Inter, sans-serif" }}>
                    <span style={{ fontWeight: 600 }}>{row.label}</span>
                    {" — "}
                    {row.unchanged ? (
                      <span style={{ color: "#888888", fontWeight: 400 }}>{row.value || "unchanged"}</span>
                    ) : row.oldValue !== undefined ? (
                      <>
                        <span style={{ fontWeight: 700 }}>{row.value}</span>
                        <span style={{ color: "#888888", fontWeight: 400 }}>{" (was " + row.oldValue + ")"}</span>
                      </>
                    ) : (
                      <span style={{ fontWeight: 700 }}>{row.value}</span>
                    )}
                  </span>
                </div>
              );
            })}
            <div style={{ marginTop: 6, fontSize: 14, color: "#1A1A1A", fontFamily: "Inter, sans-serif" }}>
              Does that look right?
            </div>
          </div>
        )}
        {msg.predictionList && (
          <div style={{ marginTop: 10, border: "1.5px dashed #D8D8D4", borderRadius: 8, background: "#F9F9F9", padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            {msg.predictionList.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 14, fontFamily: "Inter, sans-serif" }}>
                <span style={{ fontSize: 15, lineHeight: "20px", flexShrink: 0 }}>{item.icon}</span>
                <span>
                  <span style={{ fontWeight: 600, color: "#1A1A1A" }}>{item.name}</span>
                  {" — "}
                  {item.verified ? (
                    <span style={{ color: "#4A7C59", fontWeight: 400 }}>Already uploaded ✓</span>
                  ) : (
                    <span style={{ color: "#888888", fontWeight: 400 }}>{item.description}</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        )}
        {msg.uploadFilename && (
          <div style={{ marginTop: 12 }}>
            <UploadZone
              filename={msg.uploadFilename}
              buttonLabel={msg.uploadButtonLabel}
              dropText={msg.uploadDropText}
              readingText={msg.uploadReadingText}
              onVerified={() => onUploadVerified?.()}
            />
            {msg.uploadFooterLink && (
              <button
                onClick={onFooterLink}
                style={{
                  display: "block", marginTop: 8, background: "none", border: "none",
                  fontSize: 12, color: "#9B9B9B", cursor: "pointer", textDecoration: "underline",
                  fontFamily: "Inter, sans-serif", padding: 0,
                }}
              >
                {msg.uploadFooterLink}
              </button>
            )}
          </div>
        )}
        {/* Radio options — rendered inside bubble, only when not yet selected */}
        {msg.radioOptions && !chipSelected && (
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 2 }}>
            {msg.radioOptions.map((opt) => {
              const hasTooltip = !!msg.radioTooltips?.[opt];
              const tooltipOpen = openTooltip === opt;
              return (
                <div key={opt}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", cursor: "pointer" }}
                    onClick={() => onChipClick?.(opt)}>
                    {/* Radio circle */}
                    <div style={{
                      width: 16, height: 16, borderRadius: "50%", border: "1.5px solid #C0C0C0",
                      flexShrink: 0, background: "#FFFFFF",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }} />
                    <span style={{ fontSize: 15, color: "#1A1A1A", fontFamily: "Inter, sans-serif", flex: 1 }}>{opt}</span>
                    {hasTooltip && (
                      <button
                        onClick={(e) => { e.stopPropagation(); setOpenTooltip(tooltipOpen ? null : opt); }}
                        style={{
                          width: 16, height: 16, borderRadius: "50%", border: "1px solid #CCCCCC",
                          background: tooltipOpen ? "#F0F0EC" : "#FFFFFF", color: "#666666",
                          fontSize: 11, fontWeight: 600, cursor: "pointer", flexShrink: 0,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontFamily: "Inter, sans-serif", padding: 0, lineHeight: 1,
                        }}
                      >
                        ?
                      </button>
                    )}
                  </div>
                  {tooltipOpen && msg.radioTooltips?.[opt] && (
                    <div style={{
                      marginLeft: 24, marginBottom: 4, padding: "10px 12px",
                      background: "#F7F7F5", border: "1px solid #E8E8E4", borderRadius: 8,
                      fontSize: 13, color: "#4A4A4A", fontFamily: "Inter, sans-serif", lineHeight: 1.5,
                    }}>
                      {msg.radioTooltips[opt]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
        {/* Radio selected state — inside bubble, after selection */}
        {msg.radioOptions && chipSelected && (
          <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 16, height: 16, borderRadius: "50%", border: "none",
              background: "#5C7A6A", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FFFFFF" }} />
            </div>
            <span style={{ fontSize: 15, color: "#1A1A1A", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>{chipSelected}</span>
          </div>
        )}
      </div>

      {/* Single-select chips */}
      {msg.chips && !msg.multiSelect && !chipSelected && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
          {msg.chips.map((chip) => {
            const isPulsing = nlHighlightedChips?.includes(chip);
            return (
              <button
                key={chip}
                onClick={() => onChipClick?.(chip)}
                style={{
                  padding: "6px 14px", borderRadius: 999, border: "1px solid #5C7A6A",
                  background: "#FFFFFF", color: "#5C7A6A", fontSize: 14,
                  cursor: "pointer", fontFamily: "Inter, sans-serif", transition: "all 0.15s",
                  animation: isPulsing ? "nl-chip-pulse 0.8s ease-in-out" : undefined,
                }}
                onMouseEnter={(e) => { if (!isPulsing) e.currentTarget.style.background = "#EAF0ED"; }}
                onMouseLeave={(e) => { if (!isPulsing) e.currentTarget.style.background = "#FFFFFF"; }}
              >
                {chip}
              </button>
            );
          })}
        </div>
      )}

      {/* Single-select: show selected chip */}
      {msg.chips && !msg.multiSelect && chipSelected && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
          <span style={{ padding: "6px 14px", borderRadius: 999, background: "#5C7A6A", color: "#FFFFFF", fontSize: 14, fontFamily: "Inter, sans-serif" }}>
            {chipSelected}
          </span>
        </div>
      )}

      {/* Multi-select chips (toggleable) */}
      {msg.chips && msg.multiSelect && !isDone && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 2 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {msg.chips.map((chip) => {
              const active = multiSelected?.includes(chip);
              return (
                <button
                  key={chip}
                  onClick={() => onMultiToggle?.(chip)}
                  style={{
                    padding: "6px 14px", borderRadius: 999,
                    border: "1px solid #5C7A6A",
                    background: active ? "#5C7A6A" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "#5C7A6A",
                    fontSize: 14, cursor: "pointer", fontFamily: "Inter, sans-serif", transition: "all 0.15s",
                  }}
                >
                  {chip}
                </button>
              );
            })}
          </div>
          <button
            onClick={onMultiDone}
            style={{
              alignSelf: "flex-start", padding: "7px 18px", borderRadius: 8,
              background: "#5C7A6A", color: "#FFFFFF", border: "none",
              fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "Inter, sans-serif",
            }}
          >
            {msg.doneLabel ?? "Done"}
          </button>
        </div>
      )}

      {/* Multi-select: show summary after done */}
      {msg.chips && msg.multiSelect && isDone && chipSelected && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
          <span style={{ padding: "6px 14px", borderRadius: 999, background: "#5C7A6A", color: "#FFFFFF", fontSize: 14, fontFamily: "Inter, sans-serif" }}>
            {chipSelected}
          </span>
        </div>
      )}

      {/* Action button (e.g. Review & confirm) */}
      {msg.actionButton && (
        <button
          onClick={onActionButton}
          style={{
            marginTop: 4, padding: "10px 20px", borderRadius: 8,
            background: "#5C7A6A", color: "#FFFFFF", border: "none",
            fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif",
            transition: "opacity 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {msg.actionButton}
        </button>
      )}

      {/* Checkbox card list — multi-select, rendered outside the bubble */}
      {msg.checkboxOptions && !chipSelected && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 6, width: "82%" }}>
          {msg.checkboxOptions.map((opt) => {
            const checked = multiSelected?.includes(opt) ?? false;
            const isPulsing = nlHighlightedChips?.includes(opt);
            const hasTooltip = !!msg.radioTooltips?.[opt];
            const tooltipOpen = openTooltip === opt;
            return (
              <div key={opt}>
                <div
                  onClick={() => onMultiToggle?.(opt)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 12px", border: "1px solid #E8E8E4", borderRadius: 8,
                    background: checked ? "#EAF0ED" : "#FFFFFF", cursor: "pointer",
                    transition: "background 0.15s",
                    animation: isPulsing ? "nl-checkbox-pulse 0.8s ease-in-out" : undefined,
                  }}
                  onMouseEnter={(e) => { if (!checked) e.currentTarget.style.background = "#F7F7F7"; }}
                  onMouseLeave={(e) => { if (!checked) e.currentTarget.style.background = "#FFFFFF"; else e.currentTarget.style.background = "#EAF0ED"; }}
                >
                  <div style={{
                    width: 16, height: 16, borderRadius: 4, flexShrink: 0, border: checked ? "none" : "1.5px solid #CCCCCC",
                    background: checked ? "#5C7A6A" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s",
                  }}>
                    {checked && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span style={{ fontSize: 14, color: "#1A1A1A", fontFamily: "Inter, sans-serif", flex: 1 }}>{opt}</span>
                  {hasTooltip && (
                    <button
                      onClick={(e) => { e.stopPropagation(); setOpenTooltip(tooltipOpen ? null : opt); }}
                      style={{
                        width: 16, height: 16, borderRadius: "50%", border: "1px solid #CCCCCC",
                        background: tooltipOpen ? "#F0F0EC" : "#FFFFFF", color: "#666666",
                        fontSize: 11, fontWeight: 600, cursor: "pointer", flexShrink: 0,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontFamily: "Inter, sans-serif", padding: 0, lineHeight: 1,
                      }}
                    >?</button>
                  )}
                </div>
                {tooltipOpen && msg.radioTooltips?.[opt] && (
                  <div style={{
                    marginTop: 4, padding: "10px 12px", background: "#F7F7F5",
                    border: "1px solid #E8E8E4", borderRadius: 8,
                    fontSize: 13, color: "#4A4A4A", fontFamily: "Inter, sans-serif", lineHeight: 1.5,
                  }}>
                    {msg.radioTooltips[opt]}
                  </div>
                )}
              </div>
            );
          })}
          {(multiSelected?.length ?? 0) > 0 && (
            <button
              onClick={onMultiDone}
              style={{
                alignSelf: "flex-start", marginTop: 2, padding: "8px 20px", borderRadius: 8,
                background: "#5C7A6A", color: "#FFFFFF", border: "none",
                fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "Inter, sans-serif",
                transition: "opacity 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Continue
            </button>
          )}
        </div>
      )}

      {/* Checkbox cards: show summary after done */}
      {msg.checkboxOptions && chipSelected && (
        <div style={{ marginTop: 6 }}>
          <span style={{ padding: "6px 14px", borderRadius: 999, background: "#5C7A6A", color: "#FFFFFF", fontSize: 14, fontFamily: "Inter, sans-serif" }}>
            {chipSelected}
          </span>
        </div>
      )}

      {/* Inline [?] help panel — expands below bubble when helpOpen */}
      {helpOpen && msg.helpText && (
        <div style={{
          marginTop: 6, padding: "10px 14px", background: "#F7F7F5",
          border: "1px solid #E8E8E4", borderRadius: 8,
          fontSize: 13, color: "#4A4A4A", fontFamily: "Inter, sans-serif", lineHeight: 1.55,
          maxWidth: "82%",
        }}>
          {msg.helpText}
        </div>
      )}
    </div>
  );
}

// ─── Screen 3 — Agent ─────────────────────────────────────────────────────────

function AgentScreen({
  userType, form, setForm, onMidFlowReview, onTerminalReview,
}: {
  userType: UserType;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  onMidFlowReview: () => void;
  onTerminalReview: () => void;
}) {
  const userName = userType === "new" ? "Maya" : "James";

  const initialMessages: ChatMessage[] = userType === "returning" ? [{
    id: "r_welcome", from: "sage",
    text: "Welcome back, James. Last year you filed as single, W2 from Accenture at $87,000, no additional income. Same situation this year, or did anything change?",
    chips: ["Same as last year", "Some things changed"],
  }] : [{
    id: "s1", from: "sage",
    text: "Hi, I'm Sage. I'll build your tax profile in about 2 minutes. Upload your W-2 to get started.",
    uploadFilename: "W2_2025.pdf",
    uploadFooterLink: "I don't have my W-2 yet",
  }];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [chipSelections, setChipSelections] = useState<Record<string, string>>({});
  const [multiSelections, setMultiSelections] = useState<Record<string, string[]>>({});
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [visibility, setVisibility] = useState<FormVisibility>(
    userType === "returning"
      ? { section1: true, section2: true, section3: true, section4: true }
      : { section1: true, section2: true, section3: false, section4: true }
  );

  const [highlight, setHighlight] = useState<HighlightState>({
    firstName: false, lastName: false, address: false,
    employerName: false, wages: false, federalTaxWithheld: false, stateTaxWithheld: false,
  });
  const [fieldConfidence, setFieldConfidence] = useState<FieldConfidenceState>(() =>
    userType === "returning"
      ? { firstName: "prior_year", lastName: "prior_year", address: "prior_year", employerName: "prior_year", wages: "prior_year", federalTaxWithheld: "prior_year", stateTaxWithheld: "prior_year" }
      : {}
  );
  const [progress, setProgress] = useState(userType === "returning" ? 70 : 0);
  const [awaitingCorrection, setAwaitingCorrection] = useState(false);
  const [returningChangedEmployer, setReturningChangedEmployer] = useState(false);
  // NL detection state
  const [nlHighlightedChips, setNlHighlightedChips] = useState<Record<string, string[]>>({});
  const [q2AnsweredByNL, setQ2AnsweredByNL] = useState(false);
  const [q3AnsweredByNL, setQ3AnsweredByNL] = useState(false);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addSageMessage = (msg: Omit<ChatMessage, "id"> & { id?: string }, delayMs = 600) => {
    const id = msg.id ?? `s_${Date.now()}_${Math.random()}`;
    setTimeout(() => {
      setMessages((prev) => [...prev, { ...msg, id }]);
    }, delayMs);
  };

  // ── Step helpers ─────────────────────────────────────────────────────────

  const sendQ1 = (delayMs = 2800) => {
    // Prediction message first
    addSageMessage({
      from: "sage",
      text: "Based on your W-2, here's what I'll need from you if applicable:",
      predictionList: [
        { icon: "📄", name: "W-2", description: "Already uploaded", verified: true },
        { icon: "📄", name: "1099-B", description: "If you traded crypto or stocks" },
        { icon: "📄", name: "1099-NEC", description: "If you did any freelance work" },
        { icon: "📄", name: "1098", description: "If you paid mortgage interest" },
      ],
      id: "s3_prediction",
    }, delayMs - 2000);
    // "We'll collect..." line 1s after prediction
    addSageMessage({
      from: "sage",
      text: "We'll collect what's relevant as we go. Let's start with a few quick questions.",
      id: "s3_prediction_followup",
    }, delayMs - 1000);
    // Inference message 1s after that
    addSageMessage({
      from: "sage",
      text: "Based on your W-2, it looks like you have one employer and no indicators of self-employment. I still need a few details that tax documents can't tell me.",
      id: "s3_inference",
    }, delayMs);
    // Q1 radio 1s after inference
    addSageMessage({
      from: "sage",
      text: "Which best describes you?",
      radioOptions: ["Single", "Married filing jointly", "Married filing separately", "Head of household"],
      radioTooltips: {
        "Married filing jointly": "Filing jointly means you and your spouse combine your income on one tax return. It typically results in a lower tax rate than filing separately and is the most common choice for married couples.",
        "Married filing separately": "Filing separately means you and your spouse each file your own return. This is less common and usually results in a higher combined tax bill, but may make sense in specific situations.",
        "Head of household": "Head of household applies if you are unmarried and paid more than half the cost of keeping up a home for a qualifying person, like a child or dependent.",
      },
      id: "q1_filing",
    }, delayMs + 1000);
  };

  const sendQ2 = (delayMs = 800) => {
    setProgress(70);
    setMultiSelections((prev) => ({ ...prev, q2_income: [] }));
    addSageMessage({
      from: "sage",
      text: "Did any of these apply to you this year?",
      checkboxOptions: ["Stocks", "Crypto", "Freelance work", "Rental income", "None of these"],
      id: "q2_income",
    }, delayMs);
  };

  const sendQ3 = (delayMs = 800) => {
    setMultiSelections((prev) => ({ ...prev, q3_events: [] }));
    addSageMessage({
      from: "sage",
      text: "Did any of these happen this year?",
      checkboxOptions: ["Bought a home", "Got married", "Had a child", "Paid student loan interest", "Made charitable donations", "None of these"],
      radioTooltips: {
        "Paid student loan interest": "If you paid interest on a qualified student loan, you may be able to deduct up to $2,500 from your taxable income. You should receive a 1098-E form from your loan servicer showing how much interest you paid.",
      },
      id: "q3_events",
    }, delayMs);
  };

  const sendFinal = (delayMs = 800) => {
    setProgress(95);
    setVisibility((v) => ({ ...v, section3: true }));
    addSageMessage({
      from: "sage",
      text: `That's everything I need, ${userName}. Here's your complete tax profile — take a quick look and I'll pass it to the Tax Prep Agent.`,
      actionButton: "Review & confirm",
      id: "s_final",
    }, delayMs);
  };

  const sendInconsistencyCheck = (delayMs = 800) => {
    addSageMessage({
      from: "sage",
      text: "One thing I noticed — you mentioned you got married, but you selected Single as your filing status. Would you like to update that?",
      radioOptions: ["Married filing jointly", "Married filing separately", "Keep as Single"],
      radioTooltips: {
        "Married filing jointly": "Filing jointly means you and your spouse combine your income on one tax return. It typically results in a lower tax rate than filing separately and is the most common choice for married couples.",
        "Married filing separately": "Filing separately means you and your spouse each file your own return. This is less common and usually results in a higher combined tax bill, but may make sense in specific situations.",
      },
      id: "q3_status_fix",
    }, delayMs);
  };

  // Checks for married/single inconsistency before showing final message
  const checkInconsistencyAndFinalize = (delayMs = 800) => {
    setForm((f) => {
      if (f.gotMarried && f.filingStatus === "Single") {
        sendInconsistencyCheck(delayMs);
        return { ...f, q3Answered: true };
      } else {
        sendFinal(delayMs);
        // No inconsistency to resolve — mark as resolved so confidence score is correct
        return { ...f, q3Answered: true, inconsistencyResolved: true };
      }
    });
  };

  const send1099BRequest = (delayMs = 800) => {
    addSageMessage({
      from: "sage",
      text: "",
      beforeHelp: "I'll need your ",
      helpTerm: "1099-B",
      helpText: "A 1099-B is a tax form from your crypto exchange or brokerage that reports your gains and losses from selling assets like Bitcoin or stocks. You can usually download it directly from your exchange account.",
      afterHelp: " for that activity. It should have come from your exchange or brokerage. Do you have it handy?",
      chips: ["Yes, I have it", "I don't have it yet"],
      id: "1099b_request",
    }, delayMs);
  };

  const sendNECRequest = (delayMs = 800) => {
    addSageMessage({
      from: "sage",
      text: "Got it — I'll need your 1099-NEC from your client. Do you have it?",
      chips: ["Yes, I have it", "I don't have it yet"],
      id: "1099nec_request",
    }, delayMs);
  };

  const show1099BUpload = (delayMs = 600) => {
    addSageMessage({
      from: "sage",
      text: "Great! Upload it below.",
      uploadFilename: "1099-B_2025.pdf",
      uploadButtonLabel: "Upload 1099-B",
      uploadDropText: "Drop your 1099-B here or click to upload",
      uploadReadingText: "Reading your 1099-B...",
      id: "1099b_upload",
    }, delayMs);
  };

  const show1099NECUpload = (delayMs = 600) => {
    addSageMessage({
      from: "sage",
      text: "Great! Upload it below.",
      uploadFilename: "1099-NEC_2025.pdf",
      uploadButtonLabel: "Upload 1099-NEC",
      uploadDropText: "Drop your 1099-NEC here or click to upload",
      uploadReadingText: "Reading your 1099-NEC...",
      id: "1099nec_upload",
    }, delayMs);
  };

  const showUploadZone = (delayMs = 600) => {
    addSageMessage({
      from: "sage",
      text: "Great — upload it below.",
      uploadFilename: "W2_2025.pdf",
      id: "s2_upload",
    }, delayMs);
  };

  const handleFooterLink = () => {
    // "I don't have my W-2 yet" clicked on s1
    const userMsg: ChatMessage = { id: `u_${Date.now()}`, from: "user", text: "I don't have my W-2 yet" };
    setMessages((prev) => [...prev, userMsg]);
    addSageMessage({
      from: "sage",
      text: "No problem — your employer was required to send it by January 31. Check your email (search 'W-2') or your company's HR portal. Come back when you have it.",
      chips: ["I have it now"],
      id: "s1_notready",
    }, 600);
  };

  const showReturningW2Upload = (delayMs = 600) => {
    addSageMessage({
      from: "sage",
      text: "Last thing — upload your 2025 W2 so I have your updated numbers.",
      uploadFilename: "W2_2025.pdf",
      id: "returning_w2_upload",
    }, delayMs);
  };

  const showReturning1099BUpload = (delayMs = 600) => {
    addSageMessage({
      from: "sage",
      text: "Got it — upload it below.",
      uploadFilename: "1099-B_2025.pdf",
      uploadButtonLabel: "Upload 1099-B",
      uploadDropText: "Drop your 1099-B here or click to upload",
      uploadReadingText: "Reading your 1099-B...",
      id: "returning_1099b_upload",
    }, delayMs);
  };

  // Sends filing status radio for married path (returning user only)
  const sendReturningMarriedStep = (delayMs = 800) => {
    addSageMessage({
      from: "sage",
      text: "One more thing — since you got married, which best describes your filing situation?",
      radioOptions: ["Married filing jointly", "Married filing separately"],
      radioTooltips: {
        "Married filing jointly": "Filing jointly means you and your spouse combine your income on one tax return. It typically results in a lower tax rate than filing separately and is the most common choice for married couples.",
        "Married filing separately": "Filing separately means you and your spouse each file your own return. This is less common and usually results in a higher combined tax bill, but may make sense in specific situations.",
      },
      id: "returning_filing_status",
    }, delayMs);
  };

  // Sends "Review & confirm" or, if gotMarried and not yet resolved, the filing status radio first
  const sendReturningFinal = (delayMs = 800) => {
    setForm((f) => {
      if (f.gotMarried && !f.inconsistencyResolved) {
        sendReturningMarriedStep(delayMs);
      } else {
        setProgress(98);
        addSageMessage({
          from: "sage",
          text: "All set James. Here's your updated profile — everything from last year carried forward with this year's new numbers. Take a quick look and I'll pass it to the Tax Prep Agent.",
          actionButton: "Review & confirm",
          id: "returning_final",
        }, delayMs);
      }
      return f;
    });
  };

  // Checks current form state and routes to 1099-B request or final step
  const sendReturningConfirmation = (delayMs = 800) => {
    setForm((f) => {
      if (f.cryptoChecked || f.investmentsChecked) {
        addSageMessage({
          from: "sage",
          text: "",
          beforeHelp: "I'll also need your ",
          helpTerm: "1099-B",
          helpText: "A 1099-B is a tax form from your crypto exchange or brokerage that reports your gains and losses from selling assets like Bitcoin or stocks. You can usually download it directly from your exchange account.",
          afterHelp: " for that activity. Do you have it?",
          chips: ["Yes, I have it", "I don't have it yet"],
          id: "returning_1099b_request",
        }, delayMs);
      } else {
        sendReturningFinal(delayMs);
      }
      return f;
    });
  };

  // ── Chip handler ──────────────────────────────────────────────────────────

  const handleChip = (messageId: string, chip: string) => {
    setChipSelections((prev) => ({ ...prev, [messageId]: chip }));
    const userMsg: ChatMessage = { id: `u_${Date.now()}`, from: "user", text: chip };
    setMessages((prev) => [...prev, userMsg]);

    // "I have it now" after not-ready explanation
    if (messageId === "s1_notready") {
      showUploadZone();
    }

    // ── Returning user flow ───────────────────────────────────────────────────

    else if (messageId === "r_welcome") {
      if (chip === "Same as last year") {
        showReturningW2Upload();
      } else {
        // "Some things changed"
        setMultiSelections((prev) => ({ ...prev, r_delta: [] }));
        addSageMessage({
          from: "sage",
          text: "What changed this year?",
          checkboxOptions: ["New employer", "New income — crypto or investments", "Freelance work", "Rental income", "Got married", "Bought a home", "Had a child", "None of these"],
          id: "r_delta",
        });
      }
    }

    // Returning W2 extraction confirm
    else if (messageId === "returning_w2_confirm") {
      if (chip === "Something looks off") {
        addSageMessage({
          from: "sage",
          text: "No problem — what needs correcting?",
          id: "returning_correction_prompt",
        });
        setAwaitingCorrection(true);
      } else {
        // "Yes, looks right" — promote needs_review → confirmed
        setFieldConfidence((prev) => ({
          ...prev,
          ...(prev.stateTaxWithheld === "needs_review" && { stateTaxWithheld: "confirmed" }),
        }));
        sendReturningConfirmation();
      }
    }

    // Returning 1099-B request
    else if (messageId === "returning_1099b_request") {
      if (chip === "I don't have it yet") {
        addSageMessage({
          from: "sage",
          text: "No problem — you can download it from your exchange or brokerage. Come back when you have it.",
          chips: ["I have it now"],
          id: "returning_1099b_notready",
        });
      } else {
        showReturning1099BUpload();
      }
    }

    else if (messageId === "returning_1099b_notready") {
      showReturning1099BUpload();
    }

    // W2 extraction confirm
    else if (messageId === "s3_confirm") {
      if (chip === "Something looks off") {
        addSageMessage({
          from: "sage",
          text: "No problem — which field needs correcting?",
          id: "s3_correction_prompt",
        });
        setAwaitingCorrection(true);
      } else {
        // "Yes, that's correct" — promote needs_review → confirmed; extracted stays extracted
        setFieldConfidence((prev) => ({
          ...prev,
          ...(prev.stateTaxWithheld === "needs_review" && { stateTaxWithheld: "confirmed" }),
        }));
        sendQ1();
      }
    }

    // Q1 — Filing Status (radio options, handled via onChipClick like chips)
    else if (messageId === "q1_filing") {
      const statusMap: Record<string, string> = {
        "Single": "Single",
        "Married filing jointly": "Married Filing Jointly",
        "Married filing separately": "Married Filing Separately",
        "Head of household": "Head of Household",
      };
      setForm((f) => ({ ...f, filingStatus: statusMap[chip] ?? chip }));
      setProgress(70);
      sendQ2();
    }

    // 1099-B doc request
    else if (messageId === "1099b_request") {
      if (chip === "I don't have it yet") {
        addSageMessage({
          from: "sage",
          text: "No problem — you can usually download it from your exchange or brokerage account. Come back when you have it.",
          chips: ["I have it now"],
          id: "1099b_notready",
        });
      } else {
        show1099BUpload();
      }
    }

    else if (messageId === "1099b_notready") {
      show1099BUpload();
    }

    // 1099-NEC doc request
    else if (messageId === "1099nec_request") {
      if (chip === "I don't have it yet") {
        addSageMessage({
          from: "sage",
          text: "No problem — you can usually download it from your client's payment portal. Come back when you have it.",
          chips: ["I have it now"],
          id: "1099nec_notready",
        });
      } else {
        show1099NECUpload();
      }
    }

    else if (messageId === "1099nec_notready") {
      show1099NECUpload();
    }

    // Returning user — filing status confirmed after "Got married" delta path
    else if (messageId === "returning_filing_status") {
      const statusMap: Record<string, string> = {
        "Married filing jointly": "Married Filing Jointly",
        "Married filing separately": "Married Filing Separately",
      };
      setForm((f) => ({ ...f, filingStatus: statusMap[chip] ?? chip, filingStatusPending: false, inconsistencyResolved: true }));
      setProgress(98);
      addSageMessage({
        from: "sage",
        text: "All set James. Here's your updated profile — everything from last year carried forward with this year's new numbers. Take a quick look and I'll pass it to the Tax Prep Agent.",
        actionButton: "Review & confirm",
        id: "returning_final",
      });
    }

    // Q3 inconsistency fix — married/single mismatch resolved via radio
    else if (messageId === "q3_status_fix") {
      if (chip === "Keep as Single") {
        setForm((f) => ({ ...f, inconsistencyResolved: true }));
        sendFinal();
      } else {
        const statusMap: Record<string, string> = {
          "Married filing jointly": "Married Filing Jointly",
          "Married filing separately": "Married Filing Separately",
        };
        setForm((f) => ({ ...f, filingStatus: statusMap[chip] ?? chip, inconsistencyResolved: true }));
        sendFinal();
      }
    }
  };

  // ── Multi-select handlers ─────────────────────────────────────────────────

  const handleMultiToggle = (msgId: string, chip: string) => {
    setMultiSelections((prev) => {
      const current = prev[msgId] ?? [];
      let next = current.includes(chip) ? current.filter((c) => c !== chip) : [...current, chip];

      // Q2 checkbox: mutual exclusivity for "None of these"
      if (msgId === "q2_income") {
        if (chip === "None of these" && next.includes("None of these")) {
          next = ["None of these"]; // selecting "None of these" clears all others
        } else if (chip !== "None of these") {
          next = next.filter((c) => c !== "None of these"); // selecting anything clears "None"
        }
        setForm((f) => ({
          ...f,
          investmentsChecked: next.includes("Stocks"),
          cryptoChecked: next.includes("Crypto"),
          freelanceChecked: next.includes("Freelance work"),
          rentalChecked: next.includes("Rental income"),
        }));
      }

      if (msgId === "q3_events") {
        if (chip === "None of these" && next.includes("None of these")) {
          next = ["None of these"];
        } else if (chip !== "None of these") {
          next = next.filter((c) => c !== "None of these");
        }
        setForm((f) => ({
          ...f,
          boughtHome: next.includes("Bought a home"),
          gotMarried: next.includes("Got married"),
          hadChild: next.includes("Had a child"),
          studentLoan: next.includes("Paid student loan interest"),
          charitableDonations: next.includes("Made charitable donations"),
        }));
      }
      return { ...prev, [msgId]: next };
    });
  };

  const handleMultiDone = (msgId: string) => {
    const selected = multiSelections[msgId] ?? [];
    const summary = selected.length > 0 ? selected.join(", ") : "None";
    setChipSelections((prev) => ({ ...prev, [msgId]: summary }));
    const userMsg: ChatMessage = { id: `u_${Date.now()}`, from: "user", text: summary };
    setMessages((prev) => [...prev, userMsg]);

    if (msgId === "q2_income") {
      setProgress(82);
      const hasNone = selected.includes("None of these");
      const hasCrypto = selected.includes("Crypto");
      const hasStocks = selected.includes("Stocks");
      const hasFreelance = selected.includes("Freelance work");
      const hasRental = selected.includes("Rental income");
      const needsB = hasCrypto || hasStocks;
      const needsNEC = hasFreelance;

      if (!hasNone && selected.length > 0) {
        let ackText = "";
        if (needsB && needsNEC && hasRental) {
          ackText = "Got it — I've noted rental income. I'll also need your 1099-B and 1099-NEC.";
        } else if (needsB && needsNEC) {
          ackText = "Got it — I'll need your 1099-B and 1099-NEC for those.";
        } else if (needsB && hasRental) {
          ackText = "Got it — I've noted rental income. I'll also need your 1099-B for the crypto/stocks activity.";
        } else if (needsNEC && hasRental) {
          ackText = "Got it — I've noted rental income. I'll also need your 1099-NEC for the freelance income.";
        } else if (needsB) {
          ackText = "Got it — I'll need your 1099-B for that.";
        } else if (needsNEC) {
          ackText = "Got it — I'll need your 1099-NEC for that.";
        } else if (hasRental) {
          ackText = "Got it — I've noted rental income. The Tax Prep Agent will follow up on the details.";
        }
        if (ackText) {
          addSageMessage({ from: "sage", text: ackText, id: `q2_ack_${Date.now()}` });
        }
        if (needsB) {
          send1099BRequest(1200);
        } else if (needsNEC) {
          sendNECRequest(1200);
        } else {
          sendQ3(1200); // rental only
        }
      } else {
        sendQ3(); // "None of these"
      }
    }
    if (msgId === "q3_events") checkInconsistencyAndFinalize();

    if (msgId === "r_delta") {
      const hasNone = selected.includes("None of these");
      const hasNewEmployer = selected.includes("New employer");
      const hasCrypto = selected.includes("New income — crypto or investments");
      const hasFreelance = selected.includes("Freelance work");
      const hasRental = selected.includes("Rental income");
      const hasMarried = selected.includes("Got married");
      const hasBoughtHome = selected.includes("Bought a home");
      const hasChild = selected.includes("Had a child");
      const docList = ([hasCrypto && "1099-B", hasFreelance && "1099-NEC"] as (string | false)[]).filter(Boolean).join(" and ");
      const hasDoc = Boolean(docList);

      // Set all form flags simultaneously
      if (hasNewEmployer) setReturningChangedEmployer(true);
      setForm((f) => ({
        ...f,
        ...(hasCrypto && { cryptoChecked: true, investmentsChecked: true }),
        ...(hasFreelance && { freelanceChecked: true }),
        ...(hasRental && { rentalChecked: true }),
        ...(hasMarried && { gotMarried: true, filingStatus: "Married Filing Jointly", filingStatusPending: true }),
        ...(hasBoughtHome && { boughtHome: true }),
        ...(hasChild && { hadChild: true }),
      }));

      // Build combined ack message
      let ackText: string;
      if (hasNone) {
        ackText = "Got it — let's grab your updated W2 and we'll be done.";
      } else if (selected.length === 1) {
        if (hasNewEmployer) ackText = "Got it — I'll update your employer info from the new W2.";
        else if (hasCrypto) ackText = "Got it — I've flagged a 1099-B as pending for the new income.";
        else if (hasFreelance) ackText = "Got it — I've flagged a 1099-NEC as pending for the freelance income.";
        else if (hasRental) ackText = "Got it — I've noted rental income. The Tax Prep Agent will follow up on the details.";
        else if (hasMarried) ackText = "Got it — I've flagged your filing status to confirm.";
        else if (hasBoughtHome) ackText = "Got it — noted.";
        else ackText = "Got it — I've noted a new dependent.";
      } else {
        // Multiple selections — build combined message
        const sentences: string[] = [];
        if (hasMarried) sentences.push("I've flagged your filing status to confirm");
        if (hasChild) sentences.push("I've noted a new dependent");
        if (hasBoughtHome) sentences.push("I've noted a home purchase");
        if (hasNewEmployer) sentences.push("I'll update your employer info from the new W2");
        if (hasRental) sentences.push(`I've noted rental income${!hasDoc ? " — the Tax Prep Agent will follow up on the details" : ""}`);
        if (hasDoc) sentences.push(`I'll ${hasRental ? "also " : ""}need your ${docList} for that`);
        ackText = "Got it — " + sentences.join(". ") + ".";
      }

      addSageMessage({ from: "sage", text: ackText, id: `r_delta_ack_${Date.now()}` });
      showReturningW2Upload(1200);
    }
  };

  // ── Upload verified ───────────────────────────────────────────────────────

  const handleUploadVerified = (msgId: string) => {
    if (msgId === "returning_w2_upload") {
      if (returningChangedEmployer) {
        // Employer changed — update employer + wages, flash all 4 fields
        setForm((f) => ({
          ...f,
          employerName: "Google LLC",
          wages: "$91,200",
          federalTaxWithheld: "$10,900",
          stateTaxWithheld: "$4,300",
          w2Status: "verified",
        }));
        setHighlight((h) => ({ ...h, employerName: true, wages: true, federalTaxWithheld: true, stateTaxWithheld: true }));
        setTimeout(() => setHighlight((h) => ({ ...h, employerName: false, wages: false, federalTaxWithheld: false, stateTaxWithheld: false })), 1000);
        setFieldConfidence((prev) => ({ ...prev, employerName: "updated_from_prior", wages: "extracted", federalTaxWithheld: "extracted", stateTaxWithheld: "needs_review" }));
        setProgress(95);
        addSageMessage({
          from: "sage",
          text: "Here's what I found from your 2025 W-2:",
          extractionChecklist: [
            { label: "Employer", value: "Google LLC", oldValue: "Accenture" },
            { label: "Wages", value: "$91,200", oldValue: "$87,000" },
            { label: "Federal withholding", value: "$10,900", oldValue: "$10,200" },
            { label: "State withholding", value: "$4,300", oldValue: "$4,100" },
            { label: "Address", value: "unchanged", unchanged: true },
            { label: "Employer EIN", value: "unchanged", unchanged: true },
          ],
          chips: ["Yes, looks right", "Something looks off"],
          id: "returning_w2_confirm",
        }, 800);
      } else {
        // Employer unchanged — update wages only, flash 3 fields
        setForm((f) => ({
          ...f,
          wages: "$91,200",
          federalTaxWithheld: "$10,900",
          stateTaxWithheld: "$4,300",
          w2Status: "verified",
        }));
        setHighlight((h) => ({ ...h, wages: true, federalTaxWithheld: true, stateTaxWithheld: true }));
        setTimeout(() => setHighlight((h) => ({ ...h, wages: false, federalTaxWithheld: false, stateTaxWithheld: false })), 1000);
        setFieldConfidence((prev) => ({ ...prev, wages: "extracted", federalTaxWithheld: "extracted", stateTaxWithheld: "needs_review" }));
        setProgress(95);
        addSageMessage({
          from: "sage",
          text: "Here's what I found from your 2025 W-2:",
          extractionChecklist: [
            { label: "Employer", value: "Accenture", unchanged: true },
            { label: "Wages", value: "$91,200", oldValue: "$87,000" },
            { label: "Federal withholding", value: "$10,900", oldValue: "$10,200" },
            { label: "State withholding", value: "$4,300", oldValue: "$4,100" },
            { label: "Address", value: "unchanged", unchanged: true },
            { label: "Employer EIN", value: "unchanged", unchanged: true },
          ],
          chips: ["Yes, looks right", "Something looks off"],
          id: "returning_w2_confirm",
        }, 800);
      }
    }

    else if (msgId === "returning_1099b_upload") {
      setForm((f) => ({ ...f, b1099Status: "verified" }));
      addSageMessage({
        from: "sage",
        text: "Got it — 1099-B verified.",
        id: "returning_1099b_confirm",
      }, 800);
      setProgress(97);
      sendReturningFinal(1600);
    }

    else if (msgId === "s1" || msgId === "s2_upload") {
      // W2 extracted — fill all fields at once
      setForm((f) => ({
        ...f,
        firstName: "Maya", lastName: "Johnson",
        address: "123 Main St, Austin TX 78701",
        employerName: "Google LLC", wages: "$72,400",
        federalTaxWithheld: "$8,640", stateTaxWithheld: "$3,200",
        w2Status: "verified",
      }));
      setHighlight({
        firstName: true, lastName: true, address: true,
        employerName: true, wages: true, federalTaxWithheld: true, stateTaxWithheld: true,
      });
      setTimeout(() => setHighlight({
        firstName: false, lastName: false, address: false,
        employerName: false, wages: false, federalTaxWithheld: false, stateTaxWithheld: false,
      }), 1000);
      setFieldConfidence({
        firstName: "extracted", lastName: "extracted", address: "extracted",
        employerName: "extracted", wages: "extracted",
        federalTaxWithheld: "extracted", stateTaxWithheld: "needs_review",
      });
      setProgress(60);
      addSageMessage({
        from: "sage",
        text: "Here's what I found from your W-2:",
        extractionChecklist: [
          { label: "Employer", value: "Google LLC" },
          { label: "Wages", value: "$72,400" },
          { label: "Federal withholding", value: "$8,640" },
          { label: "State withholding", value: "$3,200" },
          { label: "Address", value: "123 Main St, Austin TX 78701" },
          { label: "Employer EIN", value: "61-1234567" },
        ],
        chips: ["Yes, that's correct", "Something looks off"],
        id: "s3_confirm",
      }, 800);
    }

    else if (msgId === "1099b_upload") {
      setForm((f) => ({ ...f, b1099Status: "verified" }));
      addSageMessage({
        from: "sage",
        text: "Got it — I can see crypto activity recorded. I'll make sure that's included.",
        id: "1099b_confirm",
      }, 800);
      // If freelance was also selected, chain to NEC request; otherwise go to Q3
      setForm((f) => {
        if (f.freelanceChecked) {
          sendNECRequest(1600);
        } else {
          sendQ3(1600);
        }
        return f;
      });
    }

    else if (msgId === "1099nec_upload") {
      setForm((f) => ({ ...f, nec1099Status: "verified" }));
      addSageMessage({
        from: "sage",
        text: "Got it — your 1099-NEC is verified. I'll include your freelance income.",
        id: "1099nec_confirm",
      }, 800);
      sendQ3(1600);
    }
  };

  // ── NL detection helpers ─────────────────────────────────────────────────

  const pulseChips = (msgId: string, chips: string[]) => {
    setNlHighlightedChips((prev) => ({ ...prev, [msgId]: chips }));
    setTimeout(() => setNlHighlightedChips((prev) => ({ ...prev, [msgId]: [] })), 800);
  };

  const handleQ2NL = (text: string) => {
    const t = text.toLowerCase();
    const hasCrypto = ["bitcoin", "crypto", "ethereum", "eth", "btc", "coin", "coinbase", "binance", "traded", "token"].some((k) => t.includes(k));
    const hasStocks = ["stock", "stocks", "invested", "investments", "shares", "share", "brokerage", "dividends", "robinhood", "etf", "etrade", "fidelity", "vanguard", "schwab", "sold stock", "stock market"].some((k) => t.includes(k));
    const hasFreelance = ["freelance", "freelanced", "contract", "consulting", "side job", "gig", "fiverr", "upwork"].some((k) => t.includes(k));
    const hasRental = ["rental", "rent", "rented", "landlord", "tenant", "property income", "rental property", "airbnb", "vrbo"].some((k) => t.includes(k));
    const hasNone = !hasCrypto && !hasStocks && !hasFreelance && !hasRental &&
      ["nothing", "nope", "none", "no changes", "all good", "same"].some((k) => t.includes(k));

    if (!hasCrypto && !hasStocks && !hasFreelance && !hasRental && !hasNone) {
      addSageMessage({
        from: "sage",
        text: "I didn't quite catch that — did you have any stocks, crypto, freelance, or rental income? You can select from the options above or try typing again.",
        id: `nl_q2_retry_${Date.now()}`,
      }, 600);
      return;
    }

    setQ2AnsweredByNL(true);
    setProgress(82);

    // Update form
    if (hasCrypto) setForm((f) => ({ ...f, cryptoChecked: true }));
    if (hasStocks) setForm((f) => ({ ...f, investmentsChecked: true }));
    if (hasFreelance) setForm((f) => ({ ...f, freelanceChecked: true }));
    if (hasRental) setForm((f) => ({ ...f, rentalChecked: true }));

    // Update checkbox state so rows show as checked
    const nlChecked: string[] = [];
    if (hasStocks) nlChecked.push("Stocks");
    if (hasCrypto) nlChecked.push("Crypto");
    if (hasFreelance) nlChecked.push("Freelance work");
    if (hasRental) nlChecked.push("Rental income");
    if (hasNone) nlChecked.push("None of these");
    if (nlChecked.length) {
      setMultiSelections((prev) => ({ ...prev, q2_income: nlChecked }));
      pulseChips("q2_income", nlChecked);
    }

    if (hasNone) {
      // Auto-advance after 0.8s — no Continue click needed
      setTimeout(() => sendQ3(0), 800);
      return;
    }

    // Build combined ack reply
    const needsB = hasCrypto || hasStocks;
    const needsNEC = hasFreelance;
    let replyText: string;
    if (needsB && needsNEC && hasRental) {
      replyText = "Got it — I've noted rental income. I'll also need your 1099-B and 1099-NEC.";
    } else if (needsB && needsNEC) {
      replyText = "Got it — I'll need your 1099-B and 1099-NEC for those.";
    } else if (needsB && hasRental) {
      replyText = "Got it — I've noted rental income. I'll also need your 1099-B for the crypto/stocks activity.";
    } else if (needsNEC && hasRental) {
      replyText = "Got it — I've noted rental income. I'll also need your 1099-NEC for the freelance income.";
    } else if (needsB) {
      replyText = hasCrypto && hasStocks
        ? "Got it — I'll need your 1099-B for the crypto and stocks activity."
        : hasCrypto
          ? "Got it — I'll need your 1099-B for the crypto activity."
          : "Got it — I'll need your 1099-B for the stocks activity.";
    } else if (needsNEC) {
      replyText = "Got it — I'll need your 1099-NEC for the freelance income.";
    } else {
      replyText = "Got it — I've noted rental income. The Tax Prep Agent will follow up on the details.";
    }
    addSageMessage({ from: "sage", text: replyText, id: `nl_q2_confirm_${Date.now()}` }, 600);

    if (needsB) {
      send1099BRequest(1400);
    } else if (needsNEC) {
      sendNECRequest(1400);
    } else {
      sendQ3(1400); // rental only
    }
  };

  const handleQ3NL = (text: string) => {
    const t = text.toLowerCase();
    const hasHome = ["house", "home", "bought", "mortgage", "property", "apartment", "condo", "real estate"].some((k) => t.includes(k));
    const hasMarried = ["married", "got married", "wedding", "spouse", "wife", "husband"].some((k) => t.includes(k));
    const hasChild = ["baby", "child", "kid", "born", "daughter", "son", "pregnant", "adopted"].some((k) => t.includes(k));
    const hasStudentLoan = ["student loan", "student debt", "loan interest", "sallie mae", "navient"].some((k) => t.includes(k));
    const hasCharity = ["donated", "charity", "charitable", "donation", "nonprofit", "gave to"].some((k) => t.includes(k));
    const hasNone = !hasHome && !hasMarried && !hasChild && !hasStudentLoan && !hasCharity &&
      ["nothing", "nope", "none", "no changes", "all good", "same"].some((k) => t.includes(k));

    if (!hasHome && !hasMarried && !hasChild && !hasStudentLoan && !hasCharity && !hasNone) {
      addSageMessage({
        from: "sage",
        text: "I didn't catch that — did any of these apply this year? You can select from the options above or try typing again.",
        id: `nl_q3_retry_${Date.now()}`,
      }, 600);
      return;
    }

    setQ3AnsweredByNL(true);

    // Update form
    if (hasHome) setForm((f) => ({ ...f, boughtHome: true }));
    if (hasMarried) setForm((f) => ({ ...f, gotMarried: true }));
    if (hasChild) setForm((f) => ({ ...f, hadChild: true }));
    if (hasStudentLoan) setForm((f) => ({ ...f, studentLoan: true }));
    if (hasCharity) setForm((f) => ({ ...f, charitableDonations: true }));

    // Update checkbox state so rows show as checked
    const nlChecked: string[] = [];
    if (hasHome) nlChecked.push("Bought a home");
    if (hasMarried) nlChecked.push("Got married");
    if (hasChild) nlChecked.push("Had a child");
    if (hasStudentLoan) nlChecked.push("Paid student loan interest");
    if (hasCharity) nlChecked.push("Made charitable donations");
    if (hasNone) nlChecked.push("None of these");
    if (nlChecked.length) {
      setMultiSelections((prev) => ({ ...prev, q3_events: nlChecked }));
      pulseChips("q3_events", nlChecked);
    }

    if (hasNone) {
      // Auto-advance after 0.8s
      setTimeout(() => checkInconsistencyAndFinalize(0), 800);
      return;
    }

    // Build reply
    const eventLabels: string[] = [];
    if (hasHome) eventLabels.push("buying a home");
    if (hasMarried) eventLabels.push("you got married");
    if (hasChild) eventLabels.push("a new child");
    if (hasStudentLoan) eventLabels.push("student loan interest");
    if (hasCharity) eventLabels.push("charitable donations");

    let replyText: string;
    if (eventLabels.length === 1) {
      const body = `I've noted ${eventLabels[0]}.`;
      replyText = hasMarried ? `Congratulations! ${body}` : `Got it — ${body}`;
    } else {
      const qualifier = eventLabels.length === 2 ? "both" : "all";
      const joined = eventLabels.length === 2
        ? `${eventLabels[0]} and ${eventLabels[1]}`
        : `${eventLabels.slice(0, -1).join(", ")}, and ${eventLabels[eventLabels.length - 1]}`;
      const body = `I've noted ${joined} — ${qualifier} will affect your return.`;
      replyText = hasMarried ? `Congratulations! ${body}` : `Got it — ${body}`;
    }
    addSageMessage({ from: "sage", text: replyText, id: `nl_q3_confirm_${Date.now()}` }, 600);
    checkInconsistencyAndFinalize(1400);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const text = inputValue.trim();
    const msg: ChatMessage = { id: `u_${Date.now()}`, from: "user", text };
    setMessages((prev) => [...prev, msg]);
    setInputValue("");

    if (awaitingCorrection) {
      setAwaitingCorrection(false);
      // Correction counts as full confirmation — promote needs_review → confirmed
      setFieldConfidence((prev) => ({
        ...prev,
        ...(prev.stateTaxWithheld === "needs_review" && { stateTaxWithheld: "confirmed" }),
      }));
      addSageMessage({
        from: "sage",
        text: "Got it, I've updated that.",
        id: `s_correction_${Date.now()}`,
      }, 600);
      if (userType === "returning") {
        sendReturningConfirmation(1400);
      } else {
        sendQ1(1400);
      }
      return;
    }

    // NL detection — Q2 (only when Q2 is active and not yet answered by chip or NL)
    const atQ2 = !q2AnsweredByNL && !chipSelections["q2_income"] &&
      messages.some((m) => m.id === "q2_income");
    if (atQ2) {
      handleQ2NL(text);
      return;
    }

    // NL detection — Q3 (only when Q3 is active and not yet answered by chip or NL)
    const atQ3 = !q3AnsweredByNL && !chipSelections["q3_events"] &&
      messages.some((m) => m.id === "q3_events");
    if (atQ3) {
      handleQ3NL(text);
      return;
    }
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @keyframes nl-chip-pulse {
          0%, 100% { background: #FFFFFF; }
          50% { background: #D4E8DC; box-shadow: 0 0 0 2px #C8D9D2; }
        }
        @keyframes nl-checkbox-pulse {
          0%, 100% { background: #EAF0ED; }
          50% { background: #B8D4C8; box-shadow: 0 0 0 2px #5C7A6A; }
        }
      `}</style>
      <TopBar activeStep={0} userName={userName} />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Left form */}
        <FormPanel
          form={form}
          setForm={setForm}
          visibility={visibility}
          highlight={highlight}
          progress={progress}
          userType={userType}
          fieldConfidence={fieldConfidence}
        />

        {/* Right chat */}
        <div style={{ width: "45%", background: "#FFFFFF", borderLeft: "1px solid #E8E8E4", display: "flex", flexDirection: "column" }}>
          {/* Chat header */}
          <div style={{ padding: "20px 32px 16px", borderBottom: "1px solid #E8E8E4", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%", background: "#5C7A6A", color: "#FFFFFF",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 600,
            }}>
              S
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>Sage</div>
              <div style={{ fontSize: 12, color: "#9B9B9B" }}>AI Tax Assistant</div>
            </div>
            <button
              onClick={onMidFlowReview}
              style={{
                marginLeft: "auto", padding: "6px 14px", background: "#5C7A6A", color: "#FFFFFF",
                border: "none", borderRadius: 6, fontSize: 13, cursor: "pointer", fontWeight: 500,
              }}
            >
              Review →
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
            {messages.map((msg) => (
              <Bubble
                key={msg.id}
                msg={msg}
                chipSelected={chipSelections[msg.id]}
                multiSelected={multiSelections[msg.id]}
                nlHighlightedChips={nlHighlightedChips[msg.id]}
                onChipClick={(chip) => handleChip(msg.id, chip)}
                onMultiToggle={(chip) => handleMultiToggle(msg.id, chip)}
                onMultiDone={() => handleMultiDone(msg.id)}
                onActionButton={onTerminalReview}
                onUploadVerified={() => handleUploadVerified(msg.id)}
                onFooterLink={msg.id === "s1" ? handleFooterLink : undefined}
              />
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input bar */}
          <div style={{
            borderTop: "1px solid #E8E8E4", padding: 16, display: "flex", alignItems: "center",
            gap: 10, background: "#FFFFFF", flexShrink: 0,
          }}>
            <input
              type="text"
              placeholder="Type a message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              style={{
                flex: 1, border: "none", outline: "none", fontSize: 15, color: "#1A1A1A",
                fontFamily: "Inter, sans-serif", background: "transparent",
              }}
            />
            <button
              onClick={handleSend}
              style={{
                width: 36, height: 36, borderRadius: "50%", background: "#5C7A6A",
                border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 12L12 7L2 2V5.5L9 7L2 8.5V12Z" fill="white" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Screen 4 — Summary ────────────────────────────────────────────────────────

function SummarySection({
  label,
  isEditing,
  onEdit,
  onSave,
  readContent,
  editContent,
  last = false,
}: {
  label: string;
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  readContent: React.ReactNode;
  editContent: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div style={{ padding: "16px 0", borderBottom: last ? "none" : "1px solid #F0F0EC" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: isEditing ? 12 : 6 }}>
        <span style={{ fontSize: 11, fontWeight: 500, color: "#9B9B9B", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "Inter, sans-serif" }}>
          {label}
        </span>
        {isEditing ? (
          <button onClick={onSave} style={{ fontSize: 13, color: "#5C7A6A", fontWeight: 600, background: "none", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", padding: 0 }}>
            Save
          </button>
        ) : (
          <button onClick={onEdit} style={{ fontSize: 13, color: "#5C7A6A", background: "none", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", padding: 0 }}>
            Edit
          </button>
        )}
      </div>
      {isEditing ? editContent : readContent}
    </div>
  );
}

function SummaryScreen({
  form,
  setForm,
  onHandoff,
  userType,
  reviewMode,
  onBackToChat,
}: {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  onHandoff: () => void;
  userType: UserType;
  reviewMode: "mid_flow" | "terminal";
  onBackToChat: () => void;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const [showB1099Upload, setShowB1099Upload] = useState(false);
  const [filingHelpOpen, setFilingHelpOpen] = useState(false);
  const [showNec1099Upload, setShowNec1099Upload] = useState(false);
  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const additionalIncome = [
    form.cryptoChecked && "Crypto",
    form.investmentsChecked && "Stocks",
    form.freelanceChecked && "Freelance",
    form.rentalChecked && "Rental income",
  ].filter(Boolean).join(", ") || "None";

  const lifeEvents = [
    form.boughtHome && "Bought a home",
    form.gotMarried && "Got married",
    form.hadChild && "Had a child",
    form.changedJobs && "Changed jobs",
    form.studentLoan && "Student loan interest",
    form.charitableDonations && "Charitable donations",
  ].filter(Boolean).join(", ") || "None";

  const fieldStyle: React.CSSProperties = {
    height: 34, border: "1px solid #E8E8E4", borderRadius: 6, padding: "0 10px",
    fontSize: 14, color: "#1A1A1A", background: "#F7F7F5",
    fontFamily: "Inter, sans-serif", outline: "none", width: "100%", boxSizing: "border-box",
  };

  const readText = (val: string) => (
    <span style={{ fontSize: 15, color: val ? "#1A1A1A" : "#9B9B9B", fontFamily: "Inter, sans-serif" }}>
      {val || "—"}
    </span>
  );

  // ── Status checklist ────────────────────────────────────────────────────────
  const statusRows: Array<{ ok: boolean; text: string }> = [];

  if (userType === "new") {
    // Maya
    statusRows.push({ ok: true, text: "Identity verified" });
    statusRows.push({ ok: form.w2Status === "verified", text: "W2 processed" });
    statusRows.push({ ok: !!form.filingStatus, text: "Filing status confirmed" });
    if (form.cryptoChecked || form.investmentsChecked) {
      const b1099ok = form.b1099Status === "verified";
      statusRows.push({ ok: b1099ok, text: b1099ok ? "1099-B received" : "Missing 1099-B" });
    }
    if (form.freelanceChecked) {
      const nec1099ok = form.nec1099Status === "verified";
      statusRows.push({ ok: nec1099ok, text: nec1099ok ? "1099-NEC received" : "Missing 1099-NEC" });
    }
    if (form.rentalChecked) {
      statusRows.push({ ok: true, text: "Rental income noted" });
    }
    if (form.q3Answered) {
      statusRows.push({ ok: true, text: "Life events confirmed" });
    }
    if (form.gotMarried && !form.inconsistencyResolved) {
      statusRows.push({ ok: false, text: "Filing status needs review — you noted you got married but selected Single" });
    }
  } else {
    // James
    statusRows.push({ ok: true, text: "Prior year profile loaded" });
    statusRows.push({ ok: true, text: "2024 return on file" });
    statusRows.push({ ok: form.w2Status === "verified", text: "2025 W2 processed" });
    statusRows.push({ ok: !!form.filingStatus && !form.filingStatusPending, text: "Filing status confirmed" });
    if (form.cryptoChecked || form.investmentsChecked) {
      const b1099ok = form.b1099Status === "verified";
      statusRows.push({ ok: b1099ok, text: b1099ok ? "1099-B received" : "Missing 1099-B" });
    }
    if (form.freelanceChecked) {
      const nec1099ok = form.nec1099Status === "verified";
      statusRows.push({ ok: nec1099ok, text: nec1099ok ? "1099-NEC received" : "Missing 1099-NEC" });
    }
    if (form.rentalChecked) {
      statusRows.push({ ok: true, text: "Rental income noted" });
    }
    const returningLifeEvents = [
      form.boughtHome && "bought a home",
      form.gotMarried && "got married",
      form.hadChild && "had a child",
    ].filter(Boolean) as string[];
    if (returningLifeEvents.length > 0) {
      statusRows.push({ ok: true, text: `Life event noted — ${returningLifeEvents.join(", ")}` });
    }
    if (form.gotMarried && !form.inconsistencyResolved) {
      statusRows.push({ ok: false, text: "Filing status needs review — you noted you got married but selected Single" });
    }
  }

  const allGreen = statusRows.every((r) => r.ok);
  // ── End status checklist ──────────────────────────────────────────────────

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#FAFAF8", fontFamily: "Inter, sans-serif" }}>
      <TopBar activeStep={4} userName={form.firstName || "You"} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "48px 24px" }}>
        <div style={{ width: "100%", maxWidth: 680 }}>
          {reviewMode === "mid_flow" && (
            <button
              onClick={onBackToChat}
              style={{
                display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
                color: "#5C7A6A", fontSize: 14, fontWeight: 500, fontFamily: "Inter, sans-serif",
                cursor: "pointer", padding: 0, marginBottom: 24,
              }}
            >
              ← Back to chat
            </button>
          )}
          <h1 style={{ fontSize: 28, fontWeight: 600, color: "#1A1A1A", marginBottom: 8 }}>Here's what Sage collected.</h1>
          <p style={{ fontSize: 15, color: "#6B6B6B", marginBottom: 24 }}>
            Review before we hand off to the Tax Prep Agent. You can edit anything here.
          </p>

          {/* Status checklist card */}
          <div style={{ background: allGreen ? "#F0FDF4" : "#FFFFFF", border: "1px solid #E8E8E4", borderRadius: 12, padding: 24, marginBottom: 24 }}>
            <div style={{ fontSize: 18, fontWeight: 600, color: "#1A1A1A", fontFamily: "Inter, sans-serif", marginBottom: 16 }}>
              Ready to proceed?
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {statusRows.map((row, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, height: 32, fontSize: 14, fontFamily: "Inter, sans-serif", color: row.ok ? "#1A1A1A" : "#D97706" }}>
                  {row.ok ? (
                    <svg width="14" height="12" viewBox="0 0 14 12" fill="none" style={{ flexShrink: 0 }}>
                      <path d="M1.5 6L5.5 10L12.5 1.5" stroke="#4A7C59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                      <path d="M7 2L12.5 11.5H1.5L7 2Z" stroke="#D97706" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
                      <path d="M7 6V8.5" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round" />
                      <circle cx="7" cy="10" r="0.6" fill="#D97706" />
                    </svg>
                  )}
                  <span>{row.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "#FFFFFF", border: "1px solid #E8E8E4", borderRadius: 12, padding: "0 32px", marginBottom: 24 }}>

            {/* Personal Info */}
            <SummarySection
              label="Personal Info"
              isEditing={editing === "personal"}
              onEdit={() => setEditing("personal")}
              onSave={() => setEditing(null)}
              readContent={
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {readText(`${form.firstName} ${form.lastName}`.trim())}
                  {readText(form.address)}
                </div>
              }
              editContent={
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input style={fieldStyle} value={form.firstName} onChange={(e) => set("firstName", e.target.value)} placeholder="First Name" />
                    <input style={fieldStyle} value={form.lastName} onChange={(e) => set("lastName", e.target.value)} placeholder="Last Name" />
                  </div>
                  <input style={fieldStyle} value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Address" />
                </div>
              }
            />

            {/* Employment */}
            <SummarySection
              label="Employment"
              isEditing={editing === "employment"}
              onEdit={() => setEditing("employment")}
              onSave={() => setEditing(null)}
              readContent={
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {readText(form.employerName)}
                  <span style={{ fontSize: 14, color: "#6B6B6B", fontFamily: "Inter, sans-serif" }}>
                    {[form.wages && `Wages: ${form.wages}`, form.federalTaxWithheld && `Federal withheld: ${form.federalTaxWithheld}`].filter(Boolean).join(" · ")}
                  </span>
                </div>
              }
              editContent={
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <input style={fieldStyle} value={form.employerName} onChange={(e) => set("employerName", e.target.value)} placeholder="Employer Name" />
                  <div style={{ display: "flex", gap: 8 }}>
                    <input style={fieldStyle} value={form.wages} onChange={(e) => set("wages", e.target.value)} placeholder="Wages (Box 1)" />
                    <input style={fieldStyle} value={form.federalTaxWithheld} onChange={(e) => set("federalTaxWithheld", e.target.value)} placeholder="Federal Tax Withheld" />
                  </div>
                  <input style={fieldStyle} value={form.stateTaxWithheld} onChange={(e) => set("stateTaxWithheld", e.target.value)} placeholder="State Tax Withheld" />
                </div>
              }
            />

            {/* Filing Status */}
            <SummarySection
              label="Filing Status"
              isEditing={editing === "filing"}
              onEdit={() => setEditing("filing")}
              onSave={() => setEditing(null)}
              readContent={
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, color: form.filingStatus ? "#1A1A1A" : "#9B9B9B", fontFamily: "Inter, sans-serif" }}>
                      {form.filingStatus || "—"}
                    </span>
                    {form.filingStatusPending && (
                      <span title="Please confirm your filing status" style={{ fontSize: 11, color: "#92700A", background: "#FEF3C7", border: "1px solid #F0DFA0", borderRadius: 4, padding: "2px 7px", fontFamily: "Inter, sans-serif", cursor: "default" }}>
                        ⚠ Confirm
                      </span>
                    )}
                    {(form.filingStatus === "Married Filing Jointly" || form.filingStatus === "Married Filing Separately") && (
                      <button
                        onClick={() => setFilingHelpOpen((o) => !o)}
                        style={{ width: 16, height: 16, borderRadius: "50%", border: "1px solid #BBBBBB", background: "#F7F7F5", fontSize: 10, color: "#888888", cursor: "pointer", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", justifyContent: "center", padding: 0, flexShrink: 0 }}
                      >?</button>
                    )}
                  </div>
                  {filingHelpOpen && (
                    <div style={{ marginTop: 6, padding: "10px 14px", background: "#F7F7F5", borderRadius: 6, fontSize: 13, color: "#444444", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>
                      Filing jointly combines both incomes on one return and usually results in a lower overall tax rate for married couples.
                    </div>
                  )}
                </div>
              }
              editContent={
                <select
                  value={form.filingStatus}
                  onChange={(e) => { set("filingStatus", e.target.value); set("filingStatusPending", false); }}
                  style={{ ...fieldStyle, height: 36, border: form.filingStatusPending ? "1px solid #E8C84A" : fieldStyle.border }}
                >
                  <option value="">Select...</option>
                  <option>Single</option>
                  <option>Married Filing Jointly</option>
                  <option>Married Filing Separately</option>
                  <option>Head of Household</option>
                </select>
              }
            />

            {/* Additional Income */}
            <SummarySection
              label="Additional Income"
              isEditing={editing === "income"}
              onEdit={() => setEditing("income")}
              onSave={() => setEditing(null)}
              readContent={readText(additionalIncome)}
              editContent={
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <CheckboxField label="Crypto" checked={form.cryptoChecked} onChange={(v) => set("cryptoChecked", v)} />
                  <CheckboxField label="Stocks" checked={form.investmentsChecked} onChange={(v) => set("investmentsChecked", v)} />
                  <CheckboxField label="Freelance" checked={form.freelanceChecked} onChange={(v) => set("freelanceChecked", v)} />
                  <CheckboxField label="Rental Income" checked={form.rentalChecked} onChange={(v) => set("rentalChecked", v)} />
                </div>
              }
            />

            {/* Life Events */}
            <SummarySection
              label="Life Events"
              isEditing={editing === "events"}
              onEdit={() => setEditing("events")}
              onSave={() => setEditing(null)}
              readContent={readText(lifeEvents)}
              editContent={
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <CheckboxField label="Bought a home" checked={form.boughtHome} onChange={(v) => set("boughtHome", v)} />
                  <CheckboxField label="Got married" checked={form.gotMarried} onChange={(v) => set("gotMarried", v)} />
                  <CheckboxField label="Had a child" checked={form.hadChild} onChange={(v) => set("hadChild", v)} />
                  <CheckboxField label="Changed jobs" checked={form.changedJobs} onChange={(v) => set("changedJobs", v)} />
                  <CheckboxField label="Student loan interest" checked={form.studentLoan} onChange={(v) => set("studentLoan", v)} />
                  <CheckboxField label="Charitable donations" checked={form.charitableDonations} onChange={(v) => set("charitableDonations", v)} />
                </div>
              }
            />

            {/* Documents — no edit */}
            {(() => {
              const needsB1099 = form.cryptoChecked || form.investmentsChecked;
              const b1099Pending = needsB1099 && form.b1099Status !== "verified";
              const checkIcon = (
                <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                  <path d="M1 5L4.5 8.5L11 1" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              );
              const verifiedStyle: React.CSSProperties = { fontSize: 15, color: "#4A7C59", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 6 };
              const pendingStyle: React.CSSProperties = { fontSize: 15, color: "#9B9B9B", fontFamily: "Inter, sans-serif" };

              return (
                <SummarySection
                  label="Documents"
                  isEditing={false}
                  onEdit={() => {}}
                  onSave={() => {}}
                  last={!b1099Pending}
                  readContent={
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      {userType === "returning" && (
                        <span style={verifiedStyle}>{checkIcon}2024 Return — On file</span>
                      )}
                      <span style={verifiedStyle}>
                        {checkIcon}{userType === "returning" ? "2025 W2 — Verified" : "W2 — Verified"}
                      </span>
                      {needsB1099 && (
                        <span style={form.b1099Status === "verified" ? verifiedStyle : pendingStyle}>
                          {form.b1099Status === "verified"
                            ? <>{checkIcon}{userType === "returning" ? "2025 1099-B — Verified" : "1099-B — Verified"}</>
                            : (userType === "returning" ? "2025 1099-B — Pending" : "1099-B — Pending")
                          }
                        </span>
                      )}
                      {form.freelanceChecked && (
                        <span style={form.nec1099Status === "verified" ? verifiedStyle : pendingStyle}>
                          {form.nec1099Status === "verified"
                            ? <>{checkIcon}1099-NEC — Verified</>
                            : "1099-NEC — Pending"
                          }
                        </span>
                      )}
                    </div>
                  }
                  editContent={<></>}
                />
              );
            })()}

            {/* 1099-B missing warning */}
            {(form.cryptoChecked || form.investmentsChecked) && form.b1099Status !== "verified" && (
              <div style={{ padding: "14px 0 18px", borderTop: "1px solid #F0F0EC" }}>
                <p style={{ fontSize: 13, color: "#8A6A2E", margin: "0 0 10px", lineHeight: 1.5, fontFamily: "Inter, sans-serif", background: "#FEF9EE", border: "1px solid #F0DFA0", borderRadius: 6, padding: "10px 12px" }}>
                  Your 1099-B is missing. The Tax Prep Agent will need this to process your crypto activity accurately. You can upload it now or provide it later.
                </p>
                {!showB1099Upload ? (
                  <button
                    onClick={() => setShowB1099Upload(true)}
                    style={{ padding: "7px 16px", borderRadius: 6, border: "1px solid #5C7A6A", background: "#FFFFFF", color: "#5C7A6A", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "Inter, sans-serif" }}
                  >
                    Upload 1099-B
                  </button>
                ) : (
                  <UploadZone
                    filename="1099-B_2025.pdf"
                    buttonLabel="Upload 1099-B"
                    dropText="Drop your 1099-B here or click to upload"
                    readingText="Reading your 1099-B..."
                    onVerified={() => { setForm((f) => ({ ...f, b1099Status: "verified" })); setShowB1099Upload(false); }}
                  />
                )}
              </div>
            )}

            {/* 1099-NEC missing warning */}
            {form.freelanceChecked && form.nec1099Status !== "verified" && (
              <div style={{ padding: "14px 0 18px", borderTop: "1px solid #F0F0EC" }}>
                <p style={{ fontSize: 13, color: "#8A6A2E", margin: "0 0 10px", lineHeight: 1.5, fontFamily: "Inter, sans-serif", background: "#FEF9EE", border: "1px solid #F0DFA0", borderRadius: 6, padding: "10px 12px" }}>
                  Your 1099-NEC is missing. The Tax Prep Agent will need this to process your freelance income accurately. You can upload it now or provide it later.
                </p>
                {!showNec1099Upload ? (
                  <button
                    onClick={() => setShowNec1099Upload(true)}
                    style={{ padding: "7px 16px", borderRadius: 6, border: "1px solid #5C7A6A", background: "#FFFFFF", color: "#5C7A6A", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "Inter, sans-serif" }}
                  >
                    Upload 1099-NEC
                  </button>
                ) : (
                  <UploadZone
                    filename="1099-NEC_2025.pdf"
                    buttonLabel="Upload 1099-NEC"
                    dropText="Drop your 1099-NEC here or click to upload"
                    readingText="Reading your 1099-NEC..."
                    onVerified={() => { setForm((f) => ({ ...f, nec1099Status: "verified" })); setShowNec1099Upload(false); }}
                  />
                )}
              </div>
            )}
          </div>

          <button
            onClick={onHandoff}
            style={{
              width: "100%", height: 52, background: "#5C7A6A", color: "#FFFFFF",
              border: "none", borderRadius: 8, fontSize: 16, fontWeight: 600,
              cursor: "pointer", fontFamily: "Inter, sans-serif", marginBottom: 12, transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Looks good — hand off to Tax Prep Agent
          </button>
          <p style={{ textAlign: "center", fontSize: 13, color: "#9B9B9B" }}>
            You'll be notified when your return is ready for review.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Screen 5 — Handoff ────────────────────────────────────────────────────────

function HandoffScreen({ onViewProfile }: { onViewProfile: () => void }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#FAFAF8", fontFamily: "Inter, sans-serif" }}>
      <div style={{ padding: "28px 32px" }}>
        <Wordmark />
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 24px 48px" }}>
        <div style={{ position: "relative", width: 96, height: 96, marginBottom: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <style>{`
            @keyframes pulse-ring {
              0% { transform: scale(1); opacity: 0.8; }
              50% { transform: scale(1.15); opacity: 0.35; }
              100% { transform: scale(1); opacity: 0.8; }
            }
          `}</style>
          <div style={{
            position: "absolute", width: 96, height: 96, borderRadius: "50%",
            border: "2px solid #5C7A6A", animation: "pulse-ring 2.5s ease-in-out infinite",
          }} />
          <div style={{
            width: 72, height: 72, borderRadius: "50%", background: "#EAF0ED",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, fontWeight: 700, color: "#5C7A6A",
          }}>
            S
          </div>
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 600, color: "#1A1A1A", marginBottom: 12, textAlign: "center", letterSpacing: "-0.02em" }}>
          Sage is on it.
        </h1>
        <p style={{ fontSize: 16, color: "#6B6B6B", maxWidth: 380, textAlign: "center", lineHeight: 1.6, marginBottom: 40 }}>
          Your intake is complete. The Tax Prep Agent is reviewing your profile and will begin preparing your return.
        </p>
        <div style={{ display: "flex", gap: 32, marginBottom: 48 }}>
          <span style={{ fontSize: 14, color: "#4A7C59", fontFamily: "Inter, sans-serif" }}>✓ Profile complete</span>
          <span style={{ fontSize: 14, color: "#4A7C59", fontFamily: "Inter, sans-serif" }}>✓ Documents verified</span>
          <span style={{ fontSize: 14, color: "#5C7A6A", fontFamily: "Inter, sans-serif" }}>→ Tax Prep Agent notified</span>
        </div>
        <button
          onClick={onViewProfile}
          style={{
            padding: "10px 28px", background: "transparent", color: "#5C7A6A",
            border: "1px solid #5C7A6A", borderRadius: 8, fontSize: 14,
            cursor: "pointer", fontFamily: "Inter, sans-serif", marginBottom: 20, transition: "background 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#EAF0ED")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          View my profile
        </button>
        <p style={{ fontSize: 13, color: "#9B9B9B", textAlign: "center" }}>
          We'll email you when your return is ready for review.
        </p>
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

// James's prior-year (2024) data — pre-loaded on returning user login
const JAMES_PRIOR: FormState = {
  firstName: "James", lastName: "Miller",
  address: "456 Oak Ave, Chicago IL 60601",
  filingStatus: "Single", filingStatusPending: false,
  employmentType: "W2 Employee", employerName: "Accenture",
  wages: "$87,000", federalTaxWithheld: "$10,200", stateTaxWithheld: "$4,100",
  cryptoChecked: false, freelanceChecked: false, investmentsChecked: false, rentalChecked: false,
  boughtHome: false, gotMarried: false, hadChild: false, changedJobs: false,
  studentLoan: false, charitableDonations: false,
  w2Status: "empty", b1099Status: "empty", nec1099Status: "empty",
  q3Answered: true, inconsistencyResolved: false, // James's prior year Q3 is known
};

const EMPTY_FORM: FormState = {
  firstName: "", lastName: "", address: "",
  filingStatus: "", employmentType: "", employerName: "",
  wages: "", federalTaxWithheld: "", stateTaxWithheld: "",
  cryptoChecked: false, freelanceChecked: false, investmentsChecked: false, rentalChecked: false,
  boughtHome: false, gotMarried: false, hadChild: false, changedJobs: false,
  studentLoan: false, charitableDonations: false,
  w2Status: "empty", b1099Status: "empty", nec1099Status: "empty",
  q3Answered: false, inconsistencyResolved: false,
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("signup");
  const [userType, setUserType] = useState<UserType>("new");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [reviewMode, setReviewMode] = useState<"mid_flow" | "terminal">("terminal");

  const handleMidFlowReview = () => { setReviewMode("mid_flow"); setScreen("summary"); };
  const handleTerminalReview = () => { setReviewMode("terminal"); setScreen("summary"); };
  const handleBackToChat = () => setScreen("agent");

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      {screen === "signup" && (
        <AuthScreen mode="signup" onSwitch={() => setScreen("login")} onSubmit={() => { setForm(EMPTY_FORM); setUserType("new"); setScreen("agent"); }} />
      )}
      {screen === "login" && (
        <AuthScreen mode="login" onSwitch={() => setScreen("signup")} onSubmit={() => { setForm(JAMES_PRIOR); setUserType("returning"); setScreen("agent"); }} />
      )}
      {/* AgentScreen stays mounted during mid-flow summary review to preserve chat state */}
      {(screen === "agent" || screen === "summary") && (
        <div style={{ display: screen === "agent" ? undefined : "none" }}>
          <AgentScreen userType={userType} form={form} setForm={setForm} onMidFlowReview={handleMidFlowReview} onTerminalReview={handleTerminalReview} />
        </div>
      )}
      {screen === "summary" && (
        <SummaryScreen form={form} setForm={setForm} onHandoff={() => setScreen("handoff")} userType={userType} reviewMode={reviewMode} onBackToChat={handleBackToChat} />
      )}
      {screen === "handoff" && (
        <HandoffScreen onViewProfile={() => { setReviewMode("terminal"); setScreen("summary"); }} />
      )}
    </div>
  );
}
