interface SelectFieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
  hint?: string;
}

export default function SelectField({
  label, id, value, onChange, options, hint,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-white/60">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-2.5 pr-10
            text-[#f1f1f5] text-sm appearance-none cursor-pointer
            focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40
            hover:border-white/15 transition-all duration-150
          "
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
          <svg className="w-4 h-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {hint && <p className="text-xs text-white/35">{hint}</p>}
    </div>
  );
}
