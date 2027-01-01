import { MAX_QUANTITY } from "@/lib/cart";

export function QuantitySelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (quantity: number) => void;
}) {
  return (
    <label className="flex items-center gap-3">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-12 cursor-pointer rounded-md border border-muted bg-cream px-3 hover:border-ink"
      >
        {Array.from({ length: MAX_QUANTITY }, (_, i) => (
          <option key={i}>{i + 1}</option>
        ))}
      </select>
    </label>
  );
}
