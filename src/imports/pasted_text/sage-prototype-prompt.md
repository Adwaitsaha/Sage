# Sage — Figma Make Prototype Prompt

## Brand & Visual Direction

**Product name:** Sage
**Tagline:** Your taxes, handled.
**Personality:** Calm, trustworthy, intelligent. Like a knowledgeable friend who happens to know taxes.

**Color Palette:**
- Background: #FAFAF8 (warm off-white)
- Surface / Cards: #FFFFFF
- Primary Text: #1A1A1A (deep charcoal)
- Secondary Text: #6B6B6B
- Accent: #5C7A6A (sage green)
- Accent Light: #EAF0ED (sage green tint — for chips, tags, highlights)
- Border: #E8E8E4
- Success: #4A7C59
- Error: #C0392B
- Form field fill: #F7F7F5

**Typography:**
- Font: Inter
- Headings: Inter SemiBold
- Body: Inter Regular
- Agent messages: Inter Regular, 15px
- User messages: Inter Regular, 15px
- Form labels: Inter Medium, 12px uppercase tracking
- Form values: Inter Regular, 15px

**Design principles:**
- Lots of white space — nothing feels cramped
- No drop shadows — use subtle borders instead
- Rounded corners throughout: 12px for cards, 8px for buttons, 6px for chips
- No gradients
- No icons unless absolutely necessary
- Every element earns its place

---

## Screen 1 — Landing / Sign Up

**Layout:** Centered single column, vertically centered on page

**Elements:**
- Top left: "Sage" wordmark in #1A1A1A, Inter SemiBold, 22px
- Center of page:
  - Headline: "Your taxes, handled." — Inter SemiBold, 42px, #1A1A1A
  - Subheadline: "Answer a few questions. Upload your docs. Sage does the rest." — Inter Regular, 18px, #6B6B6B, max-width 420px, centered
  - Spacing: 48px below subheadline
  - Email input field — full width (max 400px), placeholder "Email address", border #E8E8E4, background #FFFFFF, height 48px, border-radius 8px
  - Password input field — same styling, placeholder "Password"
  - 16px gap between fields
  - Primary button: "Create Account" — full width, background #5C7A6A, text #FFFFFF, height 48px, border-radius 8px, Inter SemiBold 15px
  - 24px below button: "Already have an account? Log in" — #6B6B6B, 14px, "Log in" in #5C7A6A underlined, links to Screen 2
- Bottom center: "Your data is encrypted and never sold." — 13px, #9B9B9B

**Interaction:** Clicking "Create Account" routes to Screen 3 (First-Time Filer path). Clicking "Log in" routes to Screen 2.

---

## Screen 2 — Login (Returning User)

**Layout:** Identical structure to Screen 1

**Elements:**
- Same Sage wordmark top left
- Headline: "Welcome back." — Inter SemiBold, 42px
- Subheadline: "Pick up where you left off." — Inter Regular, 18px, #6B6B6B
- Email input field
- Password input field
- Primary button: "Log In" — same styling as Screen 1
- Below button: "Don't have an account? Sign up" — links to Screen 1
- Forgot password link: "Forgot password?" — right-aligned below password field, #5C7A6A, 13px

**Interaction:** Clicking "Log In" routes to Screen 3 (Returning User path — the agent greeting is personalized).

---

## Screen 3 — Sage Agent (Hero Screen)

**Layout:** Full browser width. Two-column split. NO top navigation bar — clean and immersive.

**Top bar (full width, height 52px):**
- Left: "Sage" wordmark, #1A1A1A, 18px SemiBold
- Center: Progress indicator — 5 dots or steps labeled: "Profile → Income → Life Events → Documents → Review" — active step in #5C7A6A, inactive in #E8E8E4
- Right: User avatar initials circle (e.g., "M" for Maya) + "Maya" in 14px — subtle, top right

---

### LEFT SIDE — Tax Profile Form (55% width)

**Background:** #FAFAF8
**Padding:** 48px left, 40px right, 40px top

**Header:**
- "Your Tax Profile" — Inter SemiBold, 20px, #1A1A1A
- Subtitle: "Sage fills this in as you chat." — 13px, #9B9B9B
- Progress bar below header: thin 4px bar, fills in sage green as profile completes, showing percentage complete e.g. "32% complete"

**Form sections — appear progressively as agent collects info:**

Each section has:
- Section label in 11px uppercase tracking #9B9B9B (e.g., "PERSONAL INFO")
- 1px border-bottom #E8E8E4 below section label
- Fields below with label + editable input

**Section 1 — Personal Info** (visible immediately)
- First Name — input field
- Last Name — input field  
- Filing Status — dropdown: Single / Married Filing Jointly / Married Filing Separately / Head of Household

**Section 2 — Income** (appears after agent asks income question)
- Employment Type — auto-filled tag: "W2 Employee" in sage green pill
- Employer Name — input field
- Additional Income — checkboxes: Crypto / Freelance / Investments (checked state in #5C7A6A)

**Section 3 — Life Events** (appears after agent asks life events question)
- Checkboxes: Bought a Home / Got Married / Had a Child / Changed Jobs / None
- Checked state: sage green checkbox

**Section 4 — Documents** (appears after agent requests uploads)
- W2 — status indicator: empty / uploaded / verified
- 1099-B — same
- 1098 — same
- Each document shows a subtle file card when uploaded: filename, green checkmark, "Verified" label

**Section 5 — Deductions** (appears after life events collected)
- Checkboxes: Mortgage Interest / Property Tax / Charitable Donations / Student Loan Interest

**Form field states:**
- Empty: light gray placeholder text, border #E8E8E4
- Agent-filled: text appears with a brief sage green highlight that fades — signals the agent just filled it
- User-edited: standard black text, border #5C7A6A to show user touched it

---

### RIGHT SIDE — Chat (45% width)

**Background:** #FFFFFF
**Left border:** 1px solid #E8E8E4 separating from form
**Padding:** 32px

**Top of chat panel:**
- Small Sage avatar: circle with leaf or "S" monogram, #5C7A6A background, white text, 36px diameter
- "Sage" in 14px SemiBold next to avatar
- Subtitle: "AI Tax Assistant" in 12px #9B9B9B

**Chat messages:**

Agent message bubble:
- Background: #F4F7F5 (very light sage tint)
- Border: 1px solid #E8E8E4
- Border-radius: 12px 12px 12px 2px (flat bottom-left)
- Padding: 14px 16px
- Text: 15px #1A1A1A
- Agent name + timestamp above bubble in 11px #9B9B9B

User message bubble:
- Background: #5C7A6A
- Text: #FFFFFF
- Border-radius: 12px 12px 2px 12px (flat bottom-right)
- Padding: 14px 16px
- Aligned right

**Quick-select chips** (appear below each agent message):
- Pill shaped, border-radius 999px
- Border: 1px solid #5C7A6A
- Background: #FFFFFF
- Text: #5C7A6A, 14px
- Hover state: background #EAF0ED
- Selected state: background #5C7A6A, text #FFFFFF
- Examples: "Yes, I have a W2" / "No other income" / "Nothing changed"

**Inline document upload** (appears as a special agent message):
- Agent bubble with upload area embedded inside
- Dashed border upload zone: border #C8D9D2, background #F4F7F5, border-radius 8px
- Upload icon (simple arrow up) + "Drop your W2 here or click to upload" in 13px #6B6B6B
- Supported formats note: "PDF, JPG, PNG — max 10MB" in 11px #9B9B9B
- After upload: file card appears inside bubble — filename, green checkmark, "Reading document..." then "Verified ✓"

**Input bar (pinned to bottom of chat panel):**
- Background: #FFFFFF
- Top border: 1px solid #E8E8E4
- Text input: placeholder "Type a message..." — no border on input itself, clean
- Send button: circle, background #5C7A6A, white arrow icon, 36px diameter
- Padding: 16px

---

### First-Time Filer — Chat Script to Show in Prototype

Show these messages pre-populated to demonstrate the flow:

**Sage:** "Hi, I'm Sage — your AI tax assistant. I'll ask you a few questions, help you gather your documents, and hand everything off to our Tax Prep Agent to handle the filing. Most people finish this part in under 5 minutes. Ready?"
*Chips: "Let's go" / "Tell me more"*

**Maya:** "Let's go"

**Sage:** "Great! Were you employed at a job last year — the kind where you'd receive a W2 from your employer?"
*Chips: "Yes, I had a W2" / "No regular job" / "Multiple jobs"*

**Maya:** "Yes, I had a W2"
*(Form: Employment Type auto-fills with "W2 Employee" — green highlight flash)*

**Sage:** "Got it. Did you have any other income last year — like crypto, freelance work, or investments?"
*Chips: "Crypto" / "Freelance" / "Investments" / "None of these"*

**Maya:** "Crypto"
*(Form: Additional Income — Crypto checkbox checks itself)*

**Sage:** "Noted. Did anything significant happen in your life last year? Buying a home, getting married, having a child?"
*Chips: "Bought a home" / "Got married" / "Had a child" / "Nothing major"*

*(Show the form at approximately 45% complete at this point in the conversation)*

---

### Returning User Variant — Chat Script

Show these messages for the returning user path:

**Sage:** "Welcome back, James. Last year you filed as single, W2 from Accenture, and had some crypto activity. Same situation this year, or did anything change?"
*Chips: "Same as last year" / "Some things changed"*

**James:** "Some things changed"

**Sage:** "No problem — tell me what's different and I'll only ask about the new stuff."
*Chips: "New job" / "Got married" / "Bought a home" / "New crypto activity"*

*(Show form pre-filled at 70% from prior year data — only the changed sections are empty)*

---

## Screen 4 — Intake Summary

**Layout:** Centered single column, max-width 680px, centered on page

**Top bar:** Same as Screen 3 — Sage wordmark left, progress dots with "Review" active, user avatar right

**Content:**
- Headline: "Here's what Sage collected." — Inter SemiBold, 28px, #1A1A1A
- Subtitle: "Review your profile before we hand off to the Tax Prep Agent. You can edit anything here." — 15px, #6B6B6B

**Summary card** — white card, border 1px #E8E8E4, border-radius 12px, padding 32px:

Sections inside card (same sections as form, now fully filled):
- Personal Info: Name, Filing Status
- Income: W2 from [Employer], Crypto activity
- Life Events: [whatever was selected]
- Documents: W2 ✓ Verified, 1099-B ✓ Verified
- Deductions: [applicable ones]
- Goal: [Maximize Refund / Fast Filing / Accuracy First]

Each section has an "Edit" link top-right in #5C7A6A — clicking highlights that section for editing inline

**Below card:**
- Primary button: "Looks good — hand off to Tax Prep Agent" — full width, #5C7A6A background, white text, 52px height, border-radius 8px
- Below button: "You'll be notified when your return is ready for review." — 13px, #9B9B9B centered

---

## Screen 5 — Handoff

**Layout:** Centered, vertically and horizontally centered on page. Minimal. This is a moment, not a screen.

**Elements:**
- Sage wordmark top left (same as all screens)
- Center of page:
  - Animated circle: thin sage green ring, pulsing softly (CSS animation)
  - Inside circle: "S" monogram or leaf icon in #5C7A6A, 48px
  - Below circle (24px gap):
  - Headline: "Sage is on it." — Inter SemiBold, 32px, #1A1A1A
  - Subtext: "Your intake is complete. The Tax Prep Agent is reviewing your profile and will begin preparing your return." — Inter Regular, 16px, #6B6B6B, max-width 380px, centered
  - 40px gap
  - Status row: three items in a row with subtle icons:
    - "✓ Profile complete" — #4A7C59
    - "✓ Documents verified" — #4A7C59
    - "→ Tax Prep Agent notified" — #5C7A6A
  - 48px gap
  - Secondary button: "View my profile" — border 1px #5C7A6A, text #5C7A6A, background transparent, border-radius 8px, 44px height, 200px width
  - Below: "We'll email you at maya@email.com when your return is ready." — 13px, #9B9B9B

---

## Prototype Interactions to Wire Up in Figma Make

1. Screen 1 "Create Account" → Screen 3 (first-time filer chat pre-loaded)
2. Screen 1 "Log in" → Screen 2
3. Screen 2 "Log In" → Screen 3 (returning user chat pre-loaded)
4. Screen 3 progress bar "Review" step → Screen 4
5. Screen 4 "Looks good" button → Screen 5
6. Screen 5 "View my profile" → Screen 4
7. Quick-select chips in chat → trigger next agent message + form field animation
8. Upload zone in chat → show file card with "Verified ✓" state

---

## Notes for Figma Make

- Use Auto Layout throughout for all cards and chat bubbles
- Chat panel should feel scrollable — show a subtle scroll shadow at the top when scrolled
- Form fields animate in section by section — use smart animate between states
- The progress bar on the form fills smoothly as sections complete
- Keep all spacing on an 8px grid
- No illustrations or stock photos — pure typography and color
- The prototype tells this story: a user opens Sage, has a short conversation, watches their tax profile build itself, reviews it, and hands off to AI. That arc should feel inevitable and effortless.