"use client";

import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import InputField from "@/components/ui/InputField";
import SelectField from "@/components/ui/SelectField";
import type { SettingsState } from "@/types/settings";

const AVATAR_COLORS = [
  "#6366f1", "#8b5cf6", "#ec4899", "#f59e0b",
  "#10b981", "#3b82f6", "#ef4444", "#14b8a6",
];

const TIMEZONES = [
  { value: "UTC-12", label: "(UTC-12:00) Baker Island" },
  { value: "UTC-8", label: "(UTC-08:00) Pacific Time" },
  { value: "UTC-7", label: "(UTC-07:00) Mountain Time" },
  { value: "UTC-6", label: "(UTC-06:00) Central Time" },
  { value: "UTC-5", label: "(UTC-05:00) Eastern Time" },
  { value: "UTC-3", label: "(UTC-03:00) Buenos Aires" },
  { value: "UTC+0", label: "(UTC+00:00) London / Dublin" },
  { value: "UTC+1", label: "(UTC+01:00) Berlin / Paris" },
  { value: "UTC+2", label: "(UTC+02:00) Cairo / Helsinki" },
  { value: "UTC+3", label: "(UTC+03:00) Moscow / Istanbul" },
  { value: "UTC+5:30", label: "(UTC+05:30) Kolkata / Mumbai" },
  { value: "UTC+6", label: "(UTC+06:00) Dhaka / Almaty" },
  { value: "UTC+7", label: "(UTC+07:00) Bangkok / Jakarta" },
  { value: "UTC+8", label: "(UTC+08:00) Beijing / Singapore" },
  { value: "UTC+9", label: "(UTC+09:00) Tokyo / Seoul" },
  { value: "UTC+10", label: "(UTC+10:00) Sydney / Melbourne" },
];

interface Props {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
}

export default function ProfileSection({ settings, updateSetting }: Props) {
  const [dragging, setDragging] = useState(false);
  const initials = `${settings.firstName[0] ?? ""}${settings.lastName[0] ?? ""}`.toUpperCase();

  return (
    <div>
      <SectionHeader
        title="Profile"
        subtitle="Manage your personal information and public presence"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        }
      />

      <div className="p-6 flex flex-col gap-6">
        {/* Avatar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div
            className={`
              w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl
              font-bold shadow-xl transition-all duration-300 shrink-0 select-none
              ${dragging ? "scale-110 rotate-3" : ""}
            `}
            style={{ background: settings.avatarColor }}
            onMouseEnter={() => setDragging(true)}
            onMouseLeave={() => setDragging(false)}
          >
            {initials || "?"}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white/80 mb-1">Avatar color</p>
            <p className="text-xs text-white/35 mb-3">Pick a color for your initials avatar</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  id={`avatar-color-${color.replace("#", "")}`}
                  onClick={() => updateSetting("avatarColor", color)}
                  aria-label={`Set avatar color to ${color}`}
                  className={`
                    w-8 h-8 rounded-xl transition-all duration-150 hover:scale-110
                    ${settings.avatarColor === color
                      ? "ring-2 ring-white/80 ring-offset-2 ring-offset-[#13131f] scale-110"
                      : "opacity-70 hover:opacity-100"
                    }
                  `}
                  style={{ background: color }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Name row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            label="First Name"
            id="first-name"
            value={settings.firstName}
            onChange={(v) => updateSetting("firstName", v)}
            placeholder="First name"
          />
          <InputField
            label="Last Name"
            id="last-name"
            value={settings.lastName}
            onChange={(v) => updateSetting("lastName", v)}
            placeholder="Last name"
          />
        </div>

        <InputField
          label="Username"
          id="username"
          value={settings.username}
          onChange={(v) => updateSetting("username", v)}
          placeholder="@username"
          hint="This will appear on your public profile URL"
        />

        <InputField
          label="Email Address"
          id="email"
          type="email"
          value={settings.email}
          onChange={(v) => updateSetting("email", v)}
          placeholder="you@example.com"
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="bio" className="text-sm font-medium text-white/60">
            Bio
          </label>
          <textarea
            id="bio"
            value={settings.bio}
            onChange={(e) => updateSetting("bio", e.target.value)}
            rows={3}
            maxLength={200}
            placeholder="Tell us a bit about yourself…"
            className="
              w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-2.5
              text-[#f1f1f5] placeholder-white/20 text-sm resize-none
              focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40
              hover:border-white/15 transition-all duration-150
            "
          />
          <p className="text-xs text-white/30 text-right">{settings.bio.length}/200</p>
        </div>

        <InputField
          label="Website"
          id="website"
          type="url"
          value={settings.website}
          onChange={(v) => updateSetting("website", v)}
          placeholder="https://yourwebsite.com"
        />

        <SelectField
          label="Timezone"
          id="timezone"
          value={settings.timezone}
          onChange={(v) => updateSetting("timezone", v)}
          options={TIMEZONES}
        />
      </div>
    </div>
  );
}
