import type { Section } from "@/app/page";

interface SidebarProps {
  activeSection: Section;
  setActiveSection: (s: Section) => void;
}

const navItems: { id: Section; label: string; icon: React.ReactNode; description: string }[] = [
  {
    id: "Profile",
    label: "Profile",
    description: "Personal info & avatar",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    id: "Notifications",
    label: "Notifications",
    description: "Alerts & email preferences",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
  {
    id: "Privacy",
    label: "Privacy",
    description: "Visibility & security",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: "Appearance",
    label: "Appearance",
    description: "Theme & display options",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    id: "Account",
    label: "Account",
    description: "Language, currency & danger zone",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  return (
    <nav aria-label="Settings navigation">
      <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-3 px-3">
        Settings
      </p>
      <ul className="flex flex-col gap-0.5">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <li key={item.id}>
              <button
                id={`sidebar-${item.id.toLowerCase()}`}
                onClick={() => setActiveSection(item.id)}
                className={`
                  w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl
                  transition-all duration-150 group
                  ${
                    isActive
                      ? "bg-indigo-500/15 text-indigo-400"
                      : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                  }
                `}
              >
                <span
                  className={`transition-colors duration-150 ${
                    isActive ? "text-indigo-400" : "text-white/30 group-hover:text-white/50"
                  }`}
                >
                  {item.icon}
                </span>
                <span className="text-sm font-medium">{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
