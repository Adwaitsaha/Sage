# Sage Prototype — First-Time Filer Complete Chat Script Fix

Please replace the existing first-time filer chat script entirely with the following exact script. Every step is defined in order — agent message, chips, user selection, and exactly what updates on the form panel after each selection. Do not skip any step. Do not combine steps. Each agent message appears only after the user responds to the previous one.

---

## STEP 1 — Welcome

**Agent message:**
"Hi, I'm Sage — your AI tax assistant. I'll ask you a few questions, help you gather your documents, and hand everything off to our Tax Prep Agent to handle the filing. Most people finish this part in under 5 minutes. Ready?"

**Chips shown:**
- "Let's go"
- "Tell me more"

**If user selects "Tell me more":**
Agent replies: "Sage collects your tax information through a short conversation, reads your documents automatically, and builds your complete tax profile. Our Tax Prep Agent then files your return — you don't have to touch a single form."
Chips: "Got it, let's go"
Then proceed to Step 2.

**If user selects "Let's go":**
Proceed directly to Step 2.

**Form update:** None at this step.

---

## STEP 2 — First Name

**Agent message:**
"First, what's your first name?"

**Input type:** Free text input — no chips. User types their name and hits send.

**Form update:** 
- First Name field on the form fills in with whatever the user typed
- Field briefly highlights in #EAF0ED (sage green tint) for 1 second then returns to normal

---

## STEP 3 — Last Name

**Agent message:**
"Nice to meet you, [First Name]! And your last name?"

(Replace [First Name] with whatever the user typed in Step 2)

**Input type:** Free text input — no chips.

**Form update:**
- Last Name field fills in with whatever the user typed
- Field briefly highlights in #EAF0ED for 1 second then returns to normal

---

## STEP 4 — Filing Status

**Agent message:**
"Got it, [First Name] [Last Name]. How are you filing this year?"

**Chips shown:**
- "Single"
- "Married filing jointly"
- "Married filing separately"
- "Head of household"
- "Not sure"

**If user selects "Not sure":**
Agent replies: "No problem — are you currently married?"
Chips: "Yes" / "No"
- If "No" → treat as Single, proceed
- If "Yes" → chips: "Filing together with spouse?" / "Filing separately?"
  - Route to appropriate filing status

**Form update after selection:**
- Filing Status dropdown on the form updates to match the selected option exactly
- Field briefly highlights in #EAF0ED for 1 second

---

## STEP 5 — Employment

**Agent message:**
"Were you employed at a job last year — the kind where you'd receive a W2 from your employer?"

**Chips shown:**
- "Yes, I had a W2"
- "Multiple jobs"
- "No regular job"

**If user selects "Yes, I had a W2":**
- Form update: Employment Type field fills in as "W2 Employee" (sage green pill tag)
- Proceed to Step 6

**If user selects "Multiple jobs":**
- Agent replies: "Got it — were all of those W2 positions, or did any include freelance or 1099 work?"
- Chips: "All W2 jobs" / "Mix of W2 and 1099" / "Not sure"
  - "All W2 jobs" → Form fills "Multiple W2s" → proceed to Step 6
  - "Mix of W2 and 1099" → Form fills "W2 + 1099" → Agent says "You'll want to have both your W2s and any 1099 forms handy." → proceed to Step 6
  - "Not sure" → Agent says "That's okay — did any employer pay you without withholding taxes from your paycheck?" → Chips: "Yes I think so" / "No, taxes were always withheld" → route accordingly

**If user selects "No regular job":**
- Agent replies: "Did you have any income at all last year — freelance, investments, or anything else?"
- Chips: "Freelance / 1099" / "Investments only" / "No income"
- Form fills accordingly
- Proceed to Step 7 (skip crypto question, go to life events)

**Form update:** Employment Type field must update immediately when the chip is selected — do not wait for the next agent message.

---

## STEP 6 — Additional Income

**Agent message:**
"Did you have any other income last year — like crypto, freelance work, or investments?"

**Chips shown:**
- "Yes, crypto"
- "Yes, freelance"
- "Yes, investments"
- "Multiple of these"
- "None of these"

**If user selects "Yes, crypto":**
- Form update: Crypto checkbox under Additional Income checks itself
- Proceed to Step 7

**If user selects "Yes, freelance":**
- Form update: Freelance checkbox checks itself
- Proceed to Step 7

**If user selects "Yes, investments":**
- Form update: Investments checkbox checks itself
- Proceed to Step 7

**If user selects "Multiple of these":**
- Agent replies: "Which ones apply?"
- Show all three as toggleable chips: "Crypto" / "Freelance" / "Investments" — user can tap multiple
- Show a "Done" button below the chips
- Form update: each selected option checks its corresponding checkbox
- Proceed to Step 7

**If user selects "None of these":**
- No form update needed
- Proceed to Step 7

**Form update:** Each checkbox must check itself immediately when the corresponding chip is selected.

---

## STEP 7 — Life Events

**Agent message:**
"Did anything significant happen in your life last year that might affect your taxes?"

**Chips shown:**
- "Bought a home"
- "Got married"
- "Had a child"
- "Changed jobs"
- "Nothing major"

**User can select multiple chips before confirming. Show a "That's everything" button below the chips.**

**Form update:** Each selected chip checks its corresponding checkbox in the Life Events section of the form immediately when tapped. Unselecting a chip unchecks it.

**After user taps "That's everything":**
Proceed to Step 8.

**If user selects "Nothing major" only:**
- Proceed directly to Step 8 — no follow-up needed

---

## STEP 8 — Goal Preference

**Agent message:**
"Last question before we grab your documents — what matters most to you when filing?"

**Chips shown:**
- "Maximize my refund"
- "File fast and accurately"
- "I just want it done"

**Form update:** Goal Preference field fills in with the selected option.

---

## STEP 9 — Document Request

**Agent message is personalized based on what was collected in Steps 5–6.**

**If W2 only (no crypto, no freelance):**
"Based on what you've told me, I just need one document — your W2 from your employer. Do you have it handy?"
Chips: "Yes, ready to upload" / "I need to find it"

**If W2 + crypto:**
"Based on what you've told me, I'll need two documents — your W2 from your employer and your 1099-B for the crypto activity. Have those ready?"
Chips: "Yes, ready to upload" / "I need to find them"

**If W2 + freelance:**
"I'll need your W2 and any 1099-NEC forms from your freelance clients. Ready to upload?"
Chips: "Yes, ready to upload" / "I need to find them"

**If user selects "I need to find it / them":**
Agent replies: "No problem — your W2 should have been mailed or emailed to you by your employer by end of January. Take your time and come back when you have it."
Show a "I have it now" chip — when selected, return to the upload state below.

**If user selects "Yes, ready to upload":**
Proceed to Step 10.

---

## STEP 10 — Document Upload (Simulated)

**Agent shows an upload zone inside the chat bubble for the first document (W2):**

Upload zone styling:
- Dashed border #C8D9D2, background #F4F7F5, border-radius 8px, padding 20px
- Text: "Drop your W2 here or click to upload"
- Subtext: "PDF, JPG, PNG — max 10MB"
- Button: "Upload W2" — background #5C7A6A, white text

**When user clicks "Upload W2":**

State 1 — Immediately show a file card:
- Document icon + filename "W2_2025.pdf" + "284 KB"
- Sage green progress bar fills over 1.5 seconds
- Status text: "Reading document..."

State 2 — After 1.5 seconds:
- Progress bar disappears
- Status: "✓ Verified" in #4A7C59
- Form update: W2 row in Documents section shows "W2 ✓ Verified" with green checkmark

**Agent next message (auto-appears after verification):**
"Got it — I can see your W2 from [Employer Name]. Does that look right?"
Chips: "Yes, that's correct" / "Edit employer name"

**If "Yes, that's correct":** 
- Form update: Employer Name field fills in with "[Employer Name]"
- If crypto was selected in Step 6, proceed to upload 1099-B (repeat same upload flow with filename "1099B_2025.pdf")
- If no crypto, proceed to Step 11

**If "Edit employer name":**
- Agent: "What's the correct employer name?"
- Free text input — user types correct name
- Form updates Employer Name field with corrected value
- Proceed accordingly

**1099-B upload (only if crypto selected):**
Same upload flow as W2. After verification:
Agent: "Your 1099-B is verified. I can see crypto activity recorded — I'll make sure that's included in your profile."
Chips: "Looks right" / "I have more crypto activity"
- "Looks right" → proceed to Step 11
- "I have more crypto activity" → Agent: "No problem, you can add additional exchanges after filing begins." → proceed to Step 11

---

## STEP 11 — Confirmation & Handoff

**Agent message:**
"[First Name], I have everything I need. Here's a summary of your tax profile — take a quick look and let me know if anything needs correcting."

**Chips shown:**
- "Everything looks good"
- "I need to change something"

**If "Everything looks good":**
- Agent: "Perfect. Handing your profile off to the Tax Prep Agent now — it'll take it from here. You'll get an email when your return is ready for review."
- Transition to Screen 4 (Intake Summary) after 1.5 seconds

**If "I need to change something":**
- Agent: "No problem — what would you like to update?"
- Free text input
- Agent: "Got it, I've updated that. Anything else?"
- Chips: "That's everything" / "One more thing"
- When "That's everything" → proceed to handoff above

---

## Important Wiring Rules

1. Every chip selection must trigger the next agent message — there should be no dead ends
2. Every chip selection that corresponds to a form field must update that form field immediately — do not wait for the next agent message to update the form
3. Free text inputs (name fields, corrections) must send on pressing Enter or clicking the send button
4. The agent must never show two messages at once — each message appears only after the user responds to the previous one
5. After Step 11 confirmation, automatically navigate to Screen 4 (Intake Summary) — do not require the user to click anything extra
6. The form progress bar must increment after each step: approximately 15% per completed step