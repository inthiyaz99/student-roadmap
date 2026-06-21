export default function FormField({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input
        {...props}
        className="mt-2 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-secondary"
      />
    </label>
  );
}
