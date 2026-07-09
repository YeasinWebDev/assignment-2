# WORKFLOW.md — AI Branch Comparison

**Branches compared:** `ai-vague` vs `ai-structured`  
**Prompts compared:**
- `ai-vague` → *"Build a settings form using React"*
- `ai-structured` → *"Build a responsive Settings page using Next.js and Tailwind CSS"*

---

## Summary of Differences

| Dimension | `ai-vague` | `ai-structured` |
|---|---|---|
| Stack | Vite + React (JSX) | Next.js 15 + TypeScript |
| Files changed | 3 (App.jsx, index.css, SettingsForm.jsx) | 14 across app/, components/ui/, components/settings/, types/ |
| Sections | 4 (Profile, Notifications, Privacy, Appearance) | 5 (+ Account with localization) |
| State model | 20 flat `useState` calls in one component | Single `SettingsState` object + typed `updateSetting` generic |
| Responsive | No — sidebar always visible, 2-col grid hardcoded | Yes — mobile overlay sidebar, responsive grids, sticky header |
| TypeScript | No | Yes — full types for all props and state |

---

## Correctness

`ai-vague` delivers a working form that renders and maintains state, but all 20 state variables live in a single component (`SettingsForm`). This monolith means any re-render of the root re-evaluates every section, and a future save handler would need to collect values scattered across unrelated `useState` calls. The "Reset" button renders but is unwired — clicking it does nothing.

`ai-structured` lifts state into a typed `SettingsState` object passed via props, making save and reset trivial to wire up. The `handleSave` simulates async latency with a spinner state, accurately reflecting a real API call lifecycle. The "Reset" button correctly calls `setSettings(initialState)`. The 2FA toggle has a confirmation dialog before committing, preventing accidental activation — a real-world correctness concern absent in the vague version.

---

## Accessibility

`ai-vague` applies `role="switch"` and `aria-checked` on the Toggle, and uses `htmlFor`/`id` pairs on all inputs — solid baseline. However, the avatar color swatches have no `aria-label`, so screen readers announce only "button" with no color context.

`ai-structured` adds `aria-label` to every avatar swatch, includes a `<nav aria-label="Settings navigation">` landmark, uses semantic `<header>`, `<aside>`, and `<main>` elements, and groups toggle clusters with visible `<h3>` headings. The mobile sidebar is dismissible via overlay click. Focus-visible ring offset colours are set to match the card background — a subtle but important detail for keyboard users on dark themes.

---

## Edge Cases

`ai-vague` does not handle: an empty first or last name breaking the avatar initials (mitigated by `?? ""`), a bio with no character counter, or the "Delete Account" button doing nothing. The sidebar is not responsive and overflows on mobile viewports narrower than ~640 px.

`ai-structured` guards all three: initials fall back to `"?"`, bio has a `maxLength={200}` with a live character counter, and account deletion requires the user to type `"delete my account"` — the button stays disabled until the string matches exactly. Mobile layout is handled by a full-screen overlay sidebar triggered by a hamburger button.

---

## Review Effort

`ai-vague` is a single 359-line file. A reviewer can scan the full component in one pass, which lowers the initial effort — but also makes it harder to isolate bugs, add tests, or onboard contributors, since every concern is co-located. Estimated review time: **~10 minutes**.

`ai-structured` spans 14 files across a deliberate directory hierarchy (`components/ui/`, `components/settings/`, `types/`). Each file is focused (the largest is ~220 lines). A reviewer must navigate more files, but each is independently comprehensible. The TypeScript types catch prop mismatches at compile time, reducing runtime surprises. Estimated review time: **~25–30 minutes** — higher upfront, but lower ongoing maintenance cost.

---

## Verdict

For a throwaway prototype or assignment demo, `ai-vague` is faster to scan and verify. For any codebase that will be extended, `ai-structured`'s separation of concerns, typed state, and accessibility coverage are worth the additional review surface.
