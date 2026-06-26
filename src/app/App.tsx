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
  investmentsChecked: boolean;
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
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  agentFilled?: boolean;
  yearLabel?: string;
}) {
  const [userTouched, setUserTouched] = useState(false);

  const handleChange = (v: string) => {
    setUserTouched(true);
    onChange(v);
  };

  const border = userTouched ? "1px solid #5C7A6A" : "1px solid #E8E8E4";
  const bg = agentFilled && !userTouched ? "#EAF0ED" : "#F7F7F5";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 11, fontWeight: 500, color: "#9B9B9B", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
        {label}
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
}: {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  visibility: FormVisibility;
  highlight: HighlightState;
  progress: number;
  userType: UserType;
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
            <EditableField label="First Name" value={form.firstName} onChange={(v) => set("firstName", v)} agentFilled={highlight.firstName || !!form.firstName} />
            <EditableField label="Last Name" value={form.lastName} onChange={(v) => set("lastName", v)} agentFilled={highlight.lastName || !!form.lastName} />
            <EditableField label="Address" value={form.address} onChange={(v) => set("address", v)} agentFilled={highlight.address || !!form.address} />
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
                  <EditableField label="Employer Name" value={form.employerName} onChange={(v) => set("employerName", v)} agentFilled={highlight.employerName || !!form.employerName} yearLabel={priorYear} />
                  <EditableField label="Wages (Box 1)" value={form.wages} onChange={(v) => set("wages", v)} agentFilled={highlight.wages || !!form.wages} yearLabel={priorYear} />
                  <EditableField label="Federal Tax Withheld (Box 2)" value={form.federalTaxWithheld} onChange={(v) => set("federalTaxWithheld", v)} agentFilled={highlight.federalTaxWithheld || !!form.federalTaxWithheld} yearLabel={priorYear} />
                  <EditableField label="State Tax Withheld (Box 17)" value={form.stateTaxWithheld} onChange={(v) => set("stateTaxWithheld", v)} agentFilled={highlight.stateTaxWithheld || !!form.stateTaxWithheld} yearLabel={priorYear} />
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
  nlHighlightedChips?: string[]; // chips currently pulsing from NL detection
}) {
  const isUser = msg.from === "user";
  const isDone = !!chipSelected || (msg.multiSelect && !!multiSelected && multiSelected.length === 0 && chipSelected !== undefined);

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
        {msg.text}
        {msg.uploadFilename && (
          <div style={{ marginTop: 12 }}>
            <UploadZone
              filename={msg.uploadFilename}
              buttonLabel={msg.uploadButtonLabel}
              dropText={msg.uploadDropText}
              readingText={msg.uploadReadingText}
              onVerified={() => onUploadVerified?.()}
            />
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
    </div>
  );
}

// ─── Screen 3 — Agent ─────────────────────────────────────────────────────────

function AgentScreen({
  userType, form, setForm, onReview,
}: {
  userType: UserType;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  onReview: () => void;
}) {
  const userName = userType === "new" ? "Maya" : "James";

  const initialMessages: ChatMessage[] = userType === "returning" ? [{
    id: "r_welcome", from: "sage",
    text: "Welcome back, James. Last year you filed as single, W2 from Accenture at $87,000, no additional income. Same situation this year, or did anything change?",
    chips: ["Same as last year", "Some things changed"],
  }] : [{
    id: "s1", from: "sage",
    text: "Hi, I'm Sage. I'll get your taxes handled — no forms to fill out yourself. First, I'll need your W2 from your employer. You should have received it by email or mail in January. Do you have it handy?",
    chips: ["Yes, I have it", "I need to find it"],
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

  const sendQ1 = (delayMs = 800) => {
    addSageMessage({
      from: "sage",
      text: "One thing your W2 doesn't tell me — are you filing as single, or do you have a spouse or dependents?",
      chips: ["Single", "Married filing jointly", "Head of household", "Not sure"],
      id: "q1_filing",
    }, delayMs);
  };

  const sendQ2 = (delayMs = 800) => {
    setProgress(70);
    addSageMessage({
      from: "sage",
      text: "Any other income this year outside your job — crypto, investments, or freelance work?",
      chips: ["Crypto", "Investments", "Freelance", "Multiple", "None of these"],
      id: "q2_income",
    }, delayMs);
  };

  const sendQ3 = (delayMs = 800) => {
    addSageMessage({
      from: "sage",
      text: "Last one — any big financial changes this year? Buying a home, paying student loan interest, or making charitable donations?",
      chips: ["Bought a home", "Got married", "Had a child", "Student loan interest", "Charitable donations", "Multiple", "None"],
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

  const send1099BRequest = (delayMs = 800) => {
    addSageMessage({
      from: "sage",
      text: "Got it — I'll need your 1099-B for that. It should have come from your exchange or brokerage. Do you have it handy?",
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
      text: "Great! Upload it below.",
      uploadFilename: "W2_2025.pdf",
      id: "s2_upload",
    }, delayMs);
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

  // Checks current form state and routes to 1099-B request or final "Review & confirm"
  const sendReturningConfirmation = (delayMs = 800) => {
    setForm((f) => {
      if (f.cryptoChecked) {
        addSageMessage({
          from: "sage",
          text: "I'll also need your 1099-B for the crypto activity. Do you have it?",
          chips: ["Yes, I have it", "I don't have it yet"],
          id: "returning_1099b_request",
        }, delayMs);
      } else {
        setProgress(97);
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

  // ── Chip handler ──────────────────────────────────────────────────────────

  const handleChip = (messageId: string, chip: string) => {
    setChipSelections((prev) => ({ ...prev, [messageId]: chip }));
    const userMsg: ChatMessage = { id: `u_${Date.now()}`, from: "user", text: chip };
    setMessages((prev) => [...prev, userMsg]);

    // W2 gate
    if (messageId === "s1") {
      if (chip === "I need to find it") {
        addSageMessage({
          from: "sage",
          text: "No problem — your W2 should have been emailed or mailed by your employer by end of January. Come back when you have it.",
          chips: ["I have it now"],
          id: "s1_notready",
        });
      } else {
        showUploadZone();
      }
    }

    else if (messageId === "s1_notready") {
      showUploadZone();
    }

    // ── Returning user flow ───────────────────────────────────────────────────

    else if (messageId === "r_welcome") {
      if (chip === "Same as last year") {
        showReturningW2Upload();
      } else {
        // "Some things changed"
        addSageMessage({
          from: "sage",
          text: "What changed?",
          chips: ["New employer", "New income — crypto or investments", "Got married", "Bought a home", "Had a child", "Multiple things"],
          id: "r_delta",
        });
      }
    }

    else if (messageId === "r_delta") {
      if (chip === "Multiple things") {
        // Show multi-select — flags only set for chips the user actually picks
        addSageMessage({
          from: "sage",
          text: "Select everything that applies:",
          chips: ["New employer", "New income — crypto or investments", "Got married", "Bought a home", "Had a child"],
          multiSelect: true,
          doneLabel: "Done",
          id: "r_delta_multi",
        });
        setMultiSelections((prev) => ({ ...prev, r_delta_multi: [] }));
      } else {
        // Single chip — apply only its flag, then proceed to W2 upload
        if (chip === "New employer") {
          setReturningChangedEmployer(true);
        } else if (chip === "Got married") {
          setForm((f) => ({ ...f, filingStatus: "Married Filing Jointly", filingStatusPending: true }));
        } else if (chip === "New income — crypto or investments") {
          setForm((f) => ({ ...f, cryptoChecked: true }));
        } else if (chip === "Bought a home") {
          setForm((f) => ({ ...f, boughtHome: true }));
        } else if (chip === "Had a child") {
          setForm((f) => ({ ...f, hadChild: true }));
        }
        // "New employer": no form flag (form updates on W2 extraction)
        const ackMap: Record<string, string> = {
          "New employer": "Got it — I'll update your employer info from the new W2.",
          "New income — crypto or investments": "Got it — I've flagged a 1099-B as pending.",
          "Got married": "Got it — I've flagged your filing status to confirm.",
          "Bought a home": "Got it — noted.",
          "Had a child": "Got it — I've noted a new dependent.",
        };
        addSageMessage({
          from: "sage",
          text: ackMap[chip] ?? "Got it.",
          id: `r_ack_${Date.now()}`,
        });
        showReturningW2Upload(1200);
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
        // "Yes, looks right"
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
        sendQ1();
      }
    }

    // Q1 — Filing Status
    else if (messageId === "q1_filing") {
      if (chip === "Not sure") {
        addSageMessage({
          from: "sage",
          text: "Are you currently married?",
          chips: ["Yes", "No"],
          id: "q1_married_check",
        });
      } else {
        const statusMap: Record<string, string> = {
          "Single": "Single",
          "Married filing jointly": "Married Filing Jointly",
          "Head of household": "Head of Household",
        };
        setForm((f) => ({ ...f, filingStatus: statusMap[chip] ?? chip }));
        sendQ2();
      }
    }

    else if (messageId === "q1_married_check") {
      if (chip === "No") {
        setForm((f) => ({ ...f, filingStatus: "Single" }));
        sendQ2();
      } else {
        // "Yes"
        addSageMessage({
          from: "sage",
          text: "Got it — are you filing together or separately?",
          chips: ["Filing together", "Filing separately"],
          id: "q1_married_how",
        });
      }
    }

    else if (messageId === "q1_married_how") {
      const status = chip === "Filing together" ? "Married Filing Jointly" : "Married Filing Separately";
      setForm((f) => ({ ...f, filingStatus: status }));
      sendQ2();
    }

    // Q2 — Additional income
    else if (messageId === "q2_income") {
      if (chip === "Multiple") {
        addSageMessage({
          from: "sage",
          text: "Select all that apply:",
          chips: ["Crypto", "Investments", "Freelance"],
          multiSelect: true,
          doneLabel: "Done",
          id: "q2_multi",
        });
        setMultiSelections((prev) => ({ ...prev, q2_multi: [] }));
      } else if (chip === "None of these") {
        setProgress(82);
        sendQ3();
      } else {
        setProgress(82);
        if (chip === "Crypto") setForm((f) => ({ ...f, cryptoChecked: true }));
        if (chip === "Investments") setForm((f) => ({ ...f, investmentsChecked: true }));
        if (chip === "Freelance") setForm((f) => ({ ...f, freelanceChecked: true }));
        // Route to doc request instead of Q3 directly
        if (chip === "Freelance") {
          sendNECRequest();
        } else {
          send1099BRequest();
        }
      }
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

    // Q3 — Life events
    else if (messageId === "q3_events") {
      if (chip === "Multiple") {
        addSageMessage({
          from: "sage",
          text: "Select all that apply:",
          chips: ["Bought a home", "Got married", "Had a child", "Student loan interest", "Charitable donations"],
          multiSelect: true,
          doneLabel: "That's everything",
          id: "q3_multi",
        });
        setMultiSelections((prev) => ({ ...prev, q3_multi: [] }));
      } else if (chip === "None") {
        sendFinal();
      } else {
        if (chip === "Bought a home") setForm((f) => ({ ...f, boughtHome: true }));
        if (chip === "Got married") setForm((f) => ({ ...f, gotMarried: true }));
        if (chip === "Had a child") setForm((f) => ({ ...f, hadChild: true }));
        if (chip === "Student loan interest") setForm((f) => ({ ...f, studentLoan: true }));
        if (chip === "Charitable donations") setForm((f) => ({ ...f, charitableDonations: true }));
        sendFinal();
      }
    }
  };

  // ── Multi-select handlers ─────────────────────────────────────────────────

  const handleMultiToggle = (msgId: string, chip: string) => {
    setMultiSelections((prev) => {
      const current = prev[msgId] ?? [];
      const next = current.includes(chip) ? current.filter((c) => c !== chip) : [...current, chip];
      // Immediately update form checkboxes as user toggles
      if (msgId === "q2_multi") {
        setForm((f) => ({
          ...f,
          cryptoChecked: next.includes("Crypto"),
          investmentsChecked: next.includes("Investments"),
          freelanceChecked: next.includes("Freelance"),
        }));
      }
      if (msgId === "q3_multi") {
        setForm((f) => ({
          ...f,
          boughtHome: next.includes("Bought a home"),
          gotMarried: next.includes("Got married"),
          hadChild: next.includes("Had a child"),
          studentLoan: next.includes("Student loan interest"),
          charitableDonations: next.includes("Charitable donations"),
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

    if (msgId === "q2_multi") {
      setProgress(82);
      const needsB = selected.includes("Crypto") || selected.includes("Investments");
      const needsNEC = selected.includes("Freelance");
      if (needsB) {
        send1099BRequest();
      } else if (needsNEC) {
        sendNECRequest();
      } else {
        sendQ3();
      }
    }
    if (msgId === "q3_multi") sendFinal();

    if (msgId === "r_delta_multi") {
      // Apply only the flags for chips the user actually selected
      if (selected.includes("New employer")) {
        setReturningChangedEmployer(true);
      }
      if (selected.includes("Got married")) {
        setForm((f) => ({ ...f, filingStatus: "Married Filing Jointly", filingStatusPending: true }));
      }
      if (selected.includes("New income — crypto or investments")) {
        setForm((f) => ({ ...f, cryptoChecked: true }));
      }
      if (selected.includes("Bought a home")) {
        setForm((f) => ({ ...f, boughtHome: true }));
      }
      if (selected.includes("Had a child")) {
        setForm((f) => ({ ...f, hadChild: true }));
      }
      // "New employer" selected → no form flag, just routes to W2 upload
      addSageMessage({
        from: "sage",
        text: "Got it — I've updated your profile with those changes.",
        id: `r_delta_multi_ack_${Date.now()}`,
      });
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
        setProgress(95);
        addSageMessage({
          from: "sage",
          text: "Got it — I can see you're now at Google LLC. Earnings updated to $91,200, federal tax withheld $10,900.",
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
        setProgress(95);
        addSageMessage({
          from: "sage",
          text: "Got it — same employer, Accenture. Your 2025 earnings updated to $91,200, federal tax withheld $10,900.",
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
      addSageMessage({
        from: "sage",
        text: "All set James. Here's your updated profile — everything from last year carried forward with this year's new numbers. Take a quick look and I'll pass it to the Tax Prep Agent.",
        actionButton: "Review & confirm",
        id: "returning_final",
      }, 1600);
    }

    else if (msgId === "s2_upload") {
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
      setProgress(60);
      addSageMessage({
        from: "sage",
        text: "Got it. I can see you worked at Google LLC in 2025 and earned $72,400. Federal taxes withheld were $8,640. Does that look right?",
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
    const hasInvestments = ["stocks", "invested", "investments", "shares", "brokerage", "dividends", "robinhood", "etf"].some((k) => t.includes(k));
    const hasFreelance = ["freelance", "freelanced", "contract", "consulting", "side job", "gig", "fiverr", "upwork"].some((k) => t.includes(k));
    const hasNone = !hasCrypto && !hasInvestments && !hasFreelance &&
      ["nothing", "nope", "none", "no changes", "all good", "same"].some((k) => t.includes(k));

    if (!hasCrypto && !hasInvestments && !hasFreelance && !hasNone) {
      addSageMessage({
        from: "sage",
        text: "I didn't quite catch that — did you have any crypto, investments, or freelance income? You can select from the options above or try typing again.",
        id: `nl_q2_retry_${Date.now()}`,
      }, 600);
      return;
    }

    setQ2AnsweredByNL(true);
    setProgress(82);

    // Update form
    if (hasCrypto) setForm((f) => ({ ...f, cryptoChecked: true }));
    if (hasInvestments) setForm((f) => ({ ...f, investmentsChecked: true }));
    if (hasFreelance) setForm((f) => ({ ...f, freelanceChecked: true }));

    // Pulse matching chips
    const toHighlight: string[] = [];
    if (hasCrypto) toHighlight.push("Crypto");
    if (hasInvestments) toHighlight.push("Investments");
    if (hasFreelance) toHighlight.push("Freelance");
    if (hasNone) toHighlight.push("None of these");
    if (toHighlight.length) pulseChips("q2_income", toHighlight);

    // Build reply
    let replyText: string;
    if (hasNone) {
      replyText = "Got it — no additional income noted.";
    } else {
      const detected: string[] = [];
      const docs: string[] = [];
      if (hasCrypto) { detected.push("crypto"); docs.push("1099-B"); }
      if (hasInvestments) { detected.push("investment"); docs.push("1099-B"); }
      if (hasFreelance) { detected.push("freelance"); docs.push("1099-NEC"); }
      const uniqueDocs = [...new Set(docs)];
      if (detected.length === 1) {
        if (hasCrypto) replyText = "Got it — I've flagged a 1099-B for your crypto activity. I'll ask for that after your W2.";
        else if (hasInvestments) replyText = "Got it — I've noted investment income. I'll need your 1099-B after your W2.";
        else replyText = "Got it — I've noted freelance income. I'll need your 1099-NEC after your W2.";
      } else {
        replyText = `Got it — I've noted ${detected.join(" and ")} income. I'll need your ${uniqueDocs.join(" and ")} after your W2.`;
      }
    }
    addSageMessage({ from: "sage", text: replyText, id: `nl_q2_confirm_${Date.now()}` }, 600);

    // Proceed exactly as chip path
    if (hasNone) {
      sendQ3(1400);
    } else {
      const needsB = hasCrypto || hasInvestments;
      if (needsB) send1099BRequest(1400);
      else sendNECRequest(1400);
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

    // Pulse all matching chips
    const toHighlight: string[] = [];
    if (hasHome) toHighlight.push("Bought a home");
    if (hasMarried) toHighlight.push("Got married");
    if (hasChild) toHighlight.push("Had a child");
    if (hasStudentLoan) toHighlight.push("Student loan interest");
    if (hasCharity) toHighlight.push("Charitable donations");
    if (hasNone) toHighlight.push("None");
    if (toHighlight.length) pulseChips("q3_events", toHighlight);

    // Build reply
    const eventLabels: string[] = [];
    if (hasHome) eventLabels.push("buying a home");
    if (hasMarried) eventLabels.push("you got married");
    if (hasChild) eventLabels.push("a new child");
    if (hasStudentLoan) eventLabels.push("student loan interest");
    if (hasCharity) eventLabels.push("charitable donations");

    let replyText: string;
    if (eventLabels.length === 0) {
      replyText = "Got it — no life events to note.";
    } else {
      let body: string;
      if (eventLabels.length === 1) {
        body = `I've noted ${eventLabels[0]}.`;
      } else {
        const qualifier = eventLabels.length === 2 ? "both" : "all";
        const joined = eventLabels.length === 2
          ? `${eventLabels[0]} and ${eventLabels[1]}`
          : `${eventLabels.slice(0, -1).join(", ")}, and ${eventLabels[eventLabels.length - 1]}`;
        body = `I've noted ${joined} — ${qualifier} will affect your return.`;
      }
      replyText = hasMarried ? `Congratulations! ${body}` : `Got it — ${body}`;
    }
    addSageMessage({ from: "sage", text: replyText, id: `nl_q3_confirm_${Date.now()}` }, 600);
    sendFinal(1400);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const text = inputValue.trim();
    const msg: ChatMessage = { id: `u_${Date.now()}`, from: "user", text };
    setMessages((prev) => [...prev, msg]);
    setInputValue("");

    if (awaitingCorrection) {
      setAwaitingCorrection(false);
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
              onClick={onReview}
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
                onActionButton={onReview}
                onUploadVerified={() => handleUploadVerified(msg.id)}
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
}: {
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  onHandoff: () => void;
  userType: UserType;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const [showB1099Upload, setShowB1099Upload] = useState(false);
  const [showNec1099Upload, setShowNec1099Upload] = useState(false);
  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const additionalIncome = [
    form.cryptoChecked && "Crypto",
    form.investmentsChecked && "Investments",
    form.freelanceChecked && "Freelance",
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

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#FAFAF8", fontFamily: "Inter, sans-serif" }}>
      <TopBar activeStep={4} userName={form.firstName || "You"} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "48px 24px" }}>
        <div style={{ width: "100%", maxWidth: 680 }}>
          <h1 style={{ fontSize: 28, fontWeight: 600, color: "#1A1A1A", marginBottom: 8 }}>Here's what Sage collected.</h1>
          <p style={{ fontSize: 15, color: "#6B6B6B", marginBottom: 32 }}>
            Review before we hand off to the Tax Prep Agent. You can edit anything here.
          </p>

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
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 15, color: form.filingStatus ? "#1A1A1A" : "#9B9B9B", fontFamily: "Inter, sans-serif" }}>
                    {form.filingStatus || "—"}
                  </span>
                  {form.filingStatusPending && (
                    <span title="Please confirm your filing status" style={{ fontSize: 11, color: "#92700A", background: "#FEF3C7", border: "1px solid #F0DFA0", borderRadius: 4, padding: "2px 7px", fontFamily: "Inter, sans-serif", cursor: "default" }}>
                      ⚠ Confirm
                    </span>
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
                  <CheckboxField label="Investments" checked={form.investmentsChecked} onChange={(v) => set("investmentsChecked", v)} />
                  <CheckboxField label="Freelance" checked={form.freelanceChecked} onChange={(v) => set("freelanceChecked", v)} />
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
  cryptoChecked: false, freelanceChecked: false, investmentsChecked: false,
  boughtHome: false, gotMarried: false, hadChild: false, changedJobs: false,
  studentLoan: false, charitableDonations: false,
  w2Status: "empty", b1099Status: "empty", nec1099Status: "empty",
};

const EMPTY_FORM: FormState = {
  firstName: "", lastName: "", address: "",
  filingStatus: "", employmentType: "", employerName: "",
  wages: "", federalTaxWithheld: "", stateTaxWithheld: "",
  cryptoChecked: false, freelanceChecked: false, investmentsChecked: false,
  boughtHome: false, gotMarried: false, hadChild: false, changedJobs: false,
  studentLoan: false, charitableDonations: false,
  w2Status: "empty", b1099Status: "empty", nec1099Status: "empty",
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("signup");
  const [userType, setUserType] = useState<UserType>("new");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      {screen === "signup" && (
        <AuthScreen mode="signup" onSwitch={() => setScreen("login")} onSubmit={() => { setForm(EMPTY_FORM); setUserType("new"); setScreen("agent"); }} />
      )}
      {screen === "login" && (
        <AuthScreen mode="login" onSwitch={() => setScreen("signup")} onSubmit={() => { setForm(JAMES_PRIOR); setUserType("returning"); setScreen("agent"); }} />
      )}
      {screen === "agent" && (
        <AgentScreen userType={userType} form={form} setForm={setForm} onReview={() => setScreen("summary")} />
      )}
      {screen === "summary" && (
        <SummaryScreen form={form} setForm={setForm} onHandoff={() => setScreen("handoff")} userType={userType} />
      )}
      {screen === "handoff" && (
        <HandoffScreen onViewProfile={() => setScreen("summary")} />
      )}
    </div>
  );
}
