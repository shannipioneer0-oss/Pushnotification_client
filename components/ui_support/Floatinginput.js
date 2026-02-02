export default function FloatingInput({ label, name, value, onChange, type = "text" }) {
  const hasValue = value?.length > 0;

  return (
    <div className="relative w-full">
      <input
        name={name}               // ✅ VERY IMPORTANT
        type={type}
        value={value}
        onChange={onChange}
        className="
          w-full px-5 pt-7 pb-3
          border border-gray-300
          rounded-xl
          focus:ring-2 focus:ring-blue-500
          focus:outline-none text-black
        "
      />

      <label
        className={`
          absolute left-5 transition-all
          ${hasValue ? "top-2 text-sm text-gray-500" : "top-6 text-gray-400"}
        `}
      >
        {label}
      </label>
    </div>
  );
}