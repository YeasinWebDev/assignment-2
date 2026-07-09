import { useState } from "react";

const sections = ["Profile", "Notifications", "Privacy", "Appearance"];

const avatarColors = [
  "#6366f1", "#ec4899", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6",
];

function Toggle({ checked, onChange, id }) {
  return (
    <button
      id={id}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
        checked ? "bg-indigo-500" : "bg-white/10"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

function InputField({ label, id, type = "text", value, onChange, placeholder }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-white/70">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
      />
    </div>
  );
}

function SelectField({ label, id, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-white/70">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition appearance-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-[#1a1a2e] text-white">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function ToggleRow({ label, description, id, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-white/5 last:border-0">
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        {description && (
          <p className="text-xs text-white/40 mt-0.5">{description}</p>
        )}
      </div>
      <Toggle id={id} checked={checked} onChange={onChange} />
    </div>
  );
}

export default function SettingsForm() {
  const [activeSection, setActiveSection] = useState("Profile");
  const [saved, setSaved] = useState(false);
  const [avatarColor, setAvatarColor] = useState(avatarColors[0]);

  // Profile
  const [firstName, setFirstName] = useState("Jordan");
  const [lastName, setLastName] = useState("Avery");
  const [email, setEmail] = useState("jordan.avery@example.com");
  const [username, setUsername] = useState("jordanavery");
  const [bio, setBio] = useState("Designer & developer who loves clean UI.");
  const [website, setWebsite] = useState("https://jordanavery.dev");
  const [timezone, setTimezone] = useState("UTC-5");

  // Notifications
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(false);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [productUpdates, setProductUpdates] = useState(false);
  const [mentions, setMentions] = useState(true);
  const [comments, setComments] = useState(true);

  // Privacy
  const [profilePublic, setProfilePublic] = useState(true);
  const [showEmail, setShowEmail] = useState(false);
  const [showActivity, setShowActivity] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);

  // Appearance
  const [theme, setTheme] = useState("dark");
  const [accentColor, setAccentColor] = useState("indigo");
  const [fontSize, setFontSize] = useState("medium");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const initials = `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();

  return (
    <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
          <p className="text-white/40 mt-1 text-sm">Manage your account preferences and configuration</p>
        </div>

        <div className="flex gap-6 items-start">
          {/* Sidebar Nav */}
          <nav className="flex flex-col gap-1 w-44 shrink-0">
            {sections.map((section) => (
              <button
                key={section}
                id={`nav-${section.toLowerCase()}`}
                onClick={() => setActiveSection(section)}
                className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeSection === section
                    ? "bg-indigo-500/20 text-indigo-400 shadow-inner"
                    : "text-white/50 hover:text-white/80 hover:bg-white/5"
                }`}
              >
                {section}
              </button>
            ))}
          </nav>

          {/* Card */}
          <div className="flex-1 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden">
            <form onSubmit={handleSave}>
              {/* Profile Section */}
              {activeSection === "Profile" && (
                <div className="p-6 flex flex-col gap-5">
                  <SectionHeader title="Profile" subtitle="Update your personal information" />

                  {/* Avatar */}
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg transition-all duration-300"
                      style={{ background: avatarColor }}
                    >
                      {initials}
                    </div>
                    <div>
                      <p className="text-sm text-white/60 mb-2">Avatar color</p>
                      <div className="flex gap-2">
                        {avatarColors.map((c) => (
                          <button
                            key={c}
                            type="button"
                            id={`avatar-color-${c.replace("#", "")}`}
                            onClick={() => setAvatarColor(c)}
                            className={`w-6 h-6 rounded-full transition-transform duration-150 hover:scale-110 ${
                              avatarColor === c ? "ring-2 ring-white ring-offset-2 ring-offset-[#0f0f1a] scale-110" : ""
                            }`}
                            style={{ background: c }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="First Name" id="first-name" value={firstName} onChange={setFirstName} placeholder="First name" />
                    <InputField label="Last Name" id="last-name" value={lastName} onChange={setLastName} placeholder="Last name" />
                  </div>

                  <InputField label="Username" id="username" value={username} onChange={setUsername} placeholder="@username" />
                  <InputField label="Email" id="email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="bio" className="text-sm font-medium text-white/70">Bio</label>
                    <textarea
                      id="bio"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={3}
                      placeholder="Tell us about yourself..."
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition resize-none"
                    />
                  </div>

                  <InputField label="Website" id="website" type="url" value={website} onChange={setWebsite} placeholder="https://yoursite.com" />

                  <SelectField
                    label="Timezone"
                    id="timezone"
                    value={timezone}
                    onChange={setTimezone}
                    options={[
                      { value: "UTC-12", label: "(UTC-12:00) Baker Island" },
                      { value: "UTC-8", label: "(UTC-08:00) Pacific Time" },
                      { value: "UTC-5", label: "(UTC-05:00) Eastern Time" },
                      { value: "UTC+0", label: "(UTC+00:00) London" },
                      { value: "UTC+1", label: "(UTC+01:00) Berlin" },
                      { value: "UTC+5:30", label: "(UTC+05:30) Dhaka/Kolkata" },
                      { value: "UTC+8", label: "(UTC+08:00) Beijing" },
                      { value: "UTC+9", label: "(UTC+09:00) Tokyo" },
                    ]}
                  />
                </div>
              )}

              {/* Notifications Section */}
              {activeSection === "Notifications" && (
                <div className="p-6 flex flex-col gap-5">
                  <SectionHeader title="Notifications" subtitle="Choose what alerts you receive" />
                  <div className="rounded-xl border border-white/10 bg-white/3 px-4 divide-y divide-white/5">
                    <ToggleRow label="Email Notifications" description="Receive updates via email" id="email-notifs" checked={emailNotifs} onChange={setEmailNotifs} />
                    <ToggleRow label="Push Notifications" description="Browser & mobile push alerts" id="push-notifs" checked={pushNotifs} onChange={setPushNotifs} />
                    <ToggleRow label="Weekly Digest" description="A summary of your week's activity" id="weekly-digest" checked={weeklyDigest} onChange={setWeeklyDigest} />
                    <ToggleRow label="Product Updates" description="News about features and releases" id="product-updates" checked={productUpdates} onChange={setProductUpdates} />
                    <ToggleRow label="Mentions" description="When someone mentions you" id="mentions" checked={mentions} onChange={setMentions} />
                    <ToggleRow label="Comments" description="Replies and new comments" id="comments" checked={comments} onChange={setComments} />
                  </div>
                </div>
              )}

              {/* Privacy Section */}
              {activeSection === "Privacy" && (
                <div className="p-6 flex flex-col gap-5">
                  <SectionHeader title="Privacy" subtitle="Control your visibility and data" />
                  <div className="rounded-xl border border-white/10 bg-white/3 px-4 divide-y divide-white/5">
                    <ToggleRow label="Public Profile" description="Anyone can view your profile" id="profile-public" checked={profilePublic} onChange={setProfilePublic} />
                    <ToggleRow label="Show Email" description="Display email on your profile" id="show-email" checked={showEmail} onChange={setShowEmail} />
                    <ToggleRow label="Show Activity" description="Let others see when you're active" id="show-activity" checked={showActivity} onChange={setShowActivity} />
                    <ToggleRow label="Data Sharing" description="Share anonymized usage data" id="data-sharing" checked={dataSharing} onChange={setDataSharing} />
                    <ToggleRow label="Two-Factor Auth" description="Extra security for your account" id="two-factor" checked={twoFactor} onChange={setTwoFactor} />
                  </div>

                  <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                    <p className="text-sm font-medium text-red-400 mb-1">Danger Zone</p>
                    <p className="text-xs text-white/40 mb-3">These actions are permanent and cannot be undone.</p>
                    <button
                      type="button"
                      id="delete-account-btn"
                      className="text-xs px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition"
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              )}

              {/* Appearance Section */}
              {activeSection === "Appearance" && (
                <div className="p-6 flex flex-col gap-5">
                  <SectionHeader title="Appearance" subtitle="Customize how the app looks" />

                  <SelectField
                    label="Theme"
                    id="theme"
                    value={theme}
                    onChange={setTheme}
                    options={[
                      { value: "dark", label: "Dark" },
                      { value: "light", label: "Light" },
                      { value: "system", label: "System Default" },
                    ]}
                  />

                  <SelectField
                    label="Accent Color"
                    id="accent-color"
                    value={accentColor}
                    onChange={setAccentColor}
                    options={[
                      { value: "indigo", label: "Indigo" },
                      { value: "violet", label: "Violet" },
                      { value: "pink", label: "Pink" },
                      { value: "emerald", label: "Emerald" },
                      { value: "amber", label: "Amber" },
                    ]}
                  />

                  <SelectField
                    label="Font Size"
                    id="font-size"
                    value={fontSize}
                    onChange={setFontSize}
                    options={[
                      { value: "small", label: "Small" },
                      { value: "medium", label: "Medium" },
                      { value: "large", label: "Large" },
                    ]}
                  />

                  <div className="rounded-xl border border-white/10 bg-white/3 px-4 divide-y divide-white/5">
                    <ToggleRow label="Reduced Motion" description="Minimize animations and transitions" id="reduced-motion" checked={reducedMotion} onChange={setReducedMotion} />
                    <ToggleRow label="Compact Mode" description="Show more content with less spacing" id="compact-mode" checked={compactMode} onChange={setCompactMode} />
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between bg-white/2">
                <button
                  type="button"
                  id="cancel-btn"
                  className="text-sm text-white/40 hover:text-white/70 transition"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  id="save-settings-btn"
                  className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    saved
                      ? "bg-emerald-500 text-white scale-95"
                      : "bg-indigo-500 hover:bg-indigo-400 text-white hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95"
                  }`}
                >
                  {saved ? "✓ Saved!" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-1">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="text-sm text-white/40">{subtitle}</p>
    </div>
  );
}
