# CLAUDE.md

This file describes the project structure, conventions, and development rules for AI coding agents working in this repository.

---

## Repository Overview

This is an **assignment repository** (`assignment-2`) that contains **two independent sub-projects** on separate git branches, plus supporting documents at the root.

```
assignment-2/
├── src/                    # Vite + React sub-project (branch: ai-vague)
│   ├── App.jsx
│   ├── index.css
│   └── components/
│       └── SettingsForm.jsx
├── nextjs-settings/        # Next.js 15 + TypeScript sub-project (branch: ai-structured)
│   └── src/
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx
│       │   └── globals.css
│       ├── components/
│       │   ├── ui/         # Primitive, reusable UI components
│       │   └── settings/   # Page-level section components
│       └── types/
│           └── settings.ts
├── WORKFLOW.md             # Branch comparison analysis
├── CLAUDE.md               # This file
├── package.json            # Root: Vite project config
└── tailwind.config.cjs     # Root: Tailwind v4 config (Vite project)
```

### Branches

| Branch | Sub-project | Prompt |
|---|---|---|
| `main` | Original scaffold only | — |
| `ai-vague` | `src/` (Vite + React JSX) | "Build a settings form using React" |
| `ai-structured` | `nextjs-settings/` (Next.js + TS) | "Build a responsive Settings page using Next.js and Tailwind CSS" |

---

## Sub-project 1 — `src/` (Vite + React)

**Stack:** React 19, Vite 8, Tailwind CSS v4, oxlint  
**Run:** `npm run dev` (port 5173)  
**Lint:** `npm run lint`

### Rules

- All components live in `src/components/`. No sub-directories — this project is intentionally flat.
- JSX only, no TypeScript. Do not add `.ts` or `.tsx` files here.
- Tailwind v4 is active. Use utility classes directly; do not use `@apply`.
- `index.css` imports the Google Font (Inter) and sets `body` font. Do not remove this.
- The single `SettingsForm.jsx` holds all state. If you add a new field, add its `useState` to `SettingsForm` and thread it down as a prop.

---

## Sub-project 2 — `nextjs-settings/` (Next.js 15 + TypeScript)

**Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4  
**Run:** `cd nextjs-settings && npm run dev` (port 3000)  
**Build:** `cd nextjs-settings && npm run build`

### Directory Conventions

| Path | Purpose |
|---|---|
| `src/app/layout.tsx` | Root layout — Geist font, metadata, global CSS import |
| `src/app/page.tsx` | Entry point — owns all state, renders the shell |
| `src/app/globals.css` | CSS custom properties and base resets |
| `src/components/ui/` | Primitive, stateless, reusable atoms |
| `src/components/settings/` | One file per settings section — receive `settings` + `updateSetting` as props |
| `src/types/settings.ts` | Single source of truth for `SettingsState` interface |

### State Model

All settings state is owned by `page.tsx` as a **single `SettingsState` object**. Child section components are purely controlled — they never call `useState` for settings values.

```ts
// page.tsx pattern — do not break this contract
const updateSetting = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
  setSettings((prev) => ({ ...prev, [key]: value }));
};
```

- **Adding a new field:** Add it to `SettingsState` in `types/settings.ts`, add its initial value to `initialState` in `page.tsx`, then consume it in the relevant section component.
- **Adding a new section:** Create `src/components/settings/MySection.tsx`, add the `Section` union type entry in `page.tsx`, add a nav entry in `Sidebar.tsx`, and render it conditionally in `page.tsx`.

### Component Rules

- Every interactive element must have a unique, descriptive `id` attribute (required for browser/e2e testing).
- Use `aria-label` on icon-only buttons and color swatches.
- `role="switch"` + `aria-checked` is required on all toggle buttons.
- Use `<header>`, `<main>`, `<aside>`, `<nav>` semantic elements — do not replace with `<div>` when a semantic element applies.
- Section components must accept only `{ settings: SettingsState, updateSetting }` as props (the `sectionProps` object spread pattern). Do not add additional non-settings props without a strong reason.

### Styling Rules

- Tailwind v4 (`@import "tailwindcss"`) — no `tailwind.config.js` in this sub-project. Configuration lives in `globals.css` via `@theme inline`.
- CSS custom properties are defined in `:root` in `globals.css`. Use them for colours (`var(--accent)`, `var(--card)`, etc.) in non-Tailwind contexts.
- **Background colours:** Page background `#0d0d1a`, card background `#13131f`. These are hardcoded in some Tailwind classes (`bg-[#0d0d1a]`, `bg-[#13131f]`). Keep them consistent.
- Do not use `@apply` or `@layer components` for one-off styles — write inline Tailwind classes.
- Responsive breakpoints follow Tailwind defaults: `sm` (640px), `lg` (1024px). The sidebar switches from overlay to sticky `aside` at `lg`.

### Destructive UX Pattern

Dangerous actions (delete account, revoke sessions) follow this pattern:
1. Show a preview/label button.
2. On click, replace with an inline confirmation — either a typed-input match or explicit confirm/cancel buttons.
3. The confirm button remains `disabled` until the condition is met.
4. Provide a "Cancel" escape that restores the original state.

Do not use `window.confirm()` or `window.alert()`.

---

## CSS Design Tokens (Next.js project)

| Token | Value | Use |
|---|---|---|
| `--background` | `#0d0d1a` | Page background |
| `--card` | `#13131f` | Card/panel background |
| `--card-border` | `rgba(255,255,255,0.08)` | Card borders |
| `--text-primary` | `#f1f1f5` | Body text |
| `--text-muted` | `rgba(241,241,245,0.45)` | Secondary text |
| `--accent` | `#6366f1` | Indigo — primary CTA, active state |
| `--accent-hover` | `#818cf8` | Hover state for accent |
| `--danger` | `#ef4444` | Destructive actions |
| `--success` | `#10b981` | Success state (save confirmation) |

---

## Git Conventions

- Branch names follow `ai-<descriptor>` format (e.g., `ai-vague`, `ai-structured`).
- Commit messages are plain English, present tense: `"add ProfileSection component"`.
- Do not commit `node_modules/`, `dist/`, or `.next/` — all are in `.gitignore`.
- Both sub-projects share the same git repository root. Commit from `assignment-2/`, not from within a sub-project directory.

---

## What Not to Change

- Do not modify `WORKFLOW.md` — it is a fixed analysis document for assessment.
- Do not rename the `nextjs-settings/` directory — it is referenced in the branch comparison.
- Do not convert the `src/` project to TypeScript — the point of `ai-vague` is to demonstrate the output of a vague prompt, which produced plain JSX.
