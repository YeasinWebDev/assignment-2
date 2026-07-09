interface InputFieldProps {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  hint?: string;
}

export default function InputField({
  label, id, type = "text", value, onChange, placeholder, hint,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-white/60">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-2.5
          text-[#f1f1f5] placeholder-white/20 text-sm
          focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40
          hover:border-white/15 transition-all duration-150
        "
      />
      {hint && <p className="text-xs text-white/35">{hint}</p>}
    </div>
  );
}
