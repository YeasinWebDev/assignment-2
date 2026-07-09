interface SectionHeaderProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

export default function SectionHeader({ title, subtitle, icon }: SectionHeaderProps) {
  return (
    <div className="flex items-start gap-4 px-6 pt-6 pb-5 border-b border-white/[0.06]">
      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 text-indigo-400">
        {icon}
      </div>
      <div>
        <h2 className="text-base font-semibold text-white">{title}</h2>
        <p className="text-sm text-white/40 mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}
