

export default function FloatingSelect({
  label,
  options,
  className = "",
  ...props
}) {
  return (
    <div className="relative w-full">
      <select
        className={`
          peer w-full
          px-5 pt-7 pb-3          /* ⬅️ MORE TOP PADDING */
          text-[15px] leading-6
          text-gray-900
          bg-white
          border border-gray-300
          rounded-xl
          shadow-sm
          appearance-none
          focus:outline-none
          focus:ring-2 focus:ring-blue-500
          focus:border-blue-500
          hover:border-gray-400
          transition-all duration-200
          ${className}
        `}
        {...props}
      >
        <option value="" disabled hidden></option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Floating Label */}
      <label
        className="
          absolute left-5 top-3       /* ⬅️ LABEL HIGHER */
          text-sm font-medium text-gray-500
          pointer-events-none
          transition-all duration-200
          peer-focus:text-blue-600
        "
      >
        {label}
      </label>

      {/* Arrow */}
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-sm">
        ▾
      </span>
    </div>
  );
}
