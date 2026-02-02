export default function Select({ value, onChange, options }) {
  return (
    <select
      className="border px-4 py-2 rounded-lg text-black"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
