import Toggle from "@/components/ui/Toggle";

interface ToggleRowProps {
  label: string;
  description?: string;
  id: string;
  checked: boolean;
  onChange: (val: boolean) => void;
  badge?: string;
}

export default function ToggleRow({
  label, description, id, checked, onChange, badge,
}: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-white/[0.06] last:border-0">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-white/90">{label}</p>
          {badge && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-400 uppercase tracking-wide">
              {badge}
            </span>
          )}
        </div>
        {description && (
          <p className="text-xs text-white/35 mt-0.5">{description}</p>
        )}
      </div>
      <div className="shrink-0">
        <Toggle id={id} checked={checked} onChange={onChange} />
      </div>
    </div>
  );
}
