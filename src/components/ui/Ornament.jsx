export default function Ornament() {
  return (
    <div
      className="flex items-center gap-3"
      style={{ color: "var(--color-gold)" }}>
      <span className="h-px w-10 bg-current opacity-50" />
      <span className="text-xs">✦</span>
      <span className="h-px w-10 bg-current opacity-50" />
    </div>
  );
}
