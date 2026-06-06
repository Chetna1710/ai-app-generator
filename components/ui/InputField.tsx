"use client";

type Props = {
  label?: string;
  placeholder?: string;
};

export default function InputField({
  label,
  placeholder,
}: Props) {
  return (
    <div className="space-y-3">
      <label
        className="
        block
        text-slate-700
        font-semibold
        text-lg
        "
      >
        {label}
      </label>

      <input
        placeholder={placeholder}
        className="
        w-full
        px-5
        py-4
        rounded-2xl
        border-2
        border-slate-300
        bg-white
        text-slate-800
        placeholder:text-slate-400
        outline-none
        transition-all
        duration-300
        focus:border-violet-500
        focus:ring-4
        focus:ring-violet-200
        shadow-sm
        "
      />
    </div>
  );
}