"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import SelectField from "@/components/ui/SelectField";
import ToggleRow from "@/components/ui/ToggleRow";
import type { SettingsState } from "@/types/settings";

interface Props {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
}

const ACCENT_COLORS: { value: SettingsState["accentColor"]; label: string; hex: string }[] = [
  { value: "indigo", label: "Indigo", hex: "#6366f1" },
  { value: "violet", label: "Violet", hex: "#8b5cf6" },
  { value: "pink", label: "Pink", hex: "#ec4899" },
  { value: "emerald", label: "Emerald", hex: "#10b981" },
  { value: "amber", label: "Amber", hex: "#f59e0b" },
  { value: "cyan", label: "Cyan", hex: "#06b6d4" },
];

const THEME_OPTIONS = [
  { value: "dark", label: "Dark", icon: "🌙" },
  { value: "light", label: "Light", icon: "☀️" },
  { value: "system", label: "System", icon: "💻" },
];

export default function AppearanceSection({ settings, updateSetting }: Props) {
  return (
    <div>
      <SectionHeader
        title="Appearance"
        subtitle="Customize the look and feel of your experience"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        }
      />

      <div className="p-6 flex flex-col gap-6">
        {/* Theme */}
        <div>
          <p className="text-sm font-medium text-white/60 mb-3">Theme</p>
          <div className="grid grid-cols-3 gap-2">
            {THEME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                id={`theme-${opt.value}`}
                type="button"
                onClick={() => updateSetting("theme", opt.value as SettingsState["theme"])}
                className={`
                  flex flex-col items-center gap-2 py-4 px-3 rounded-xl border transition-all duration-150
                  ${settings.theme === opt.value
                    ? "border-indigo-500/60 bg-indigo-500/10 text-indigo-400"
                    : "border-white/[0.07] bg-white/[0.02] text-white/50 hover:border-white/15 hover:text-white/70"
                  }
                `}
              >
                <span className="text-xl">{opt.icon}</span>
                <span className="text-xs font-medium">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Accent Color */}
        <div>
          <p className="text-sm font-medium text-white/60 mb-1">Accent Color</p>
          <p className="text-xs text-white/30 mb-3">Used for buttons, links, and highlights</p>
          <div className="flex flex-wrap gap-3">
            {ACCENT_COLORS.map((color) => (
              <button
                key={color.value}
                type="button"
                id={`accent-${color.value}`}
                onClick={() => updateSetting("accentColor", color.value)}
                title={color.label}
                className={`
                  flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-150
                  ${settings.accentColor === color.value
                    ? "border-white/40 text-white scale-105"
                    : "border-white/10 text-white/50 hover:border-white/20 hover:text-white/70"
                  }
                `}
              >
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: color.hex }} />
                {color.label}
              </button>
            ))}
          </div>
        </div>

        {/* Font Size */}
        <SelectField
          label="Font Size"
          id="font-size"
          value={settings.fontSize}
          onChange={(v) => updateSetting("fontSize", v as SettingsState["fontSize"])}
          options={[
            { value: "small", label: "Small — Compact, fits more content" },
            { value: "medium", label: "Medium — Balanced (recommended)" },
            { value: "large", label: "Large — Easier to read" },
          ]}
        />

        {/* Display toggles */}
        <div>
          <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Display Options
          </h3>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 divide-y divide-white/[0.06]">
            <ToggleRow
              label="Reduced Motion"
              description="Minimize animations and transitions throughout the UI"
              id="reduced-motion"
              checked={settings.reducedMotion}
              onChange={(v) => updateSetting("reducedMotion", v)}
            />
            <ToggleRow
              label="Compact Mode"
              description="Show more content with tighter spacing"
              id="compact-mode"
              checked={settings.compactMode}
              onChange={(v) => updateSetting("compactMode", v)}
            />
            <ToggleRow
              label="Collapsed Sidebar"
              description="Start with a collapsed navigation sidebar"
              id="sidebar-collapsed"
              checked={settings.sidebarCollapsed}
              onChange={(v) => updateSetting("sidebarCollapsed", v)}
            />
          </div>
        </div>

        {/* Preview card */}
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">Preview</p>
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: ACCENT_COLORS.find(c => c.value === settings.accentColor)?.hex ?? "#6366f1" }}>
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Accent Preview</p>
                <p className="text-xs text-white/40">This is how your accent color appears</p>
              </div>
            </div>
            <button
              type="button"
              className="w-full py-2 rounded-lg text-sm font-semibold text-white transition"
              style={{ background: ACCENT_COLORS.find(c => c.value === settings.accentColor)?.hex ?? "#6366f1" }}
            >
              Sample Button
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
