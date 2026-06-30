import useCountdown from "../../hooks/useCountdown";

const UNIT_LABELS = [
  { key: "days", label: "Hari" },
  { key: "hours", label: "Jam" },
  { key: "minutes", label: "Menit" },
  { key: "seconds", label: "Detik" },
];

export default function CountdownTimer({ target }) {
  const timeLeft = useCountdown(target);

  if (timeLeft.isFinished) {
    return (
      <p
        className="text-base md:text-lg font-semibold tracking-wide text-center"
        style={{
          color: "var(--color-gold)",
          fontFamily: "var(--font-sub-header)",
        }}>
        Hari bahagia telah tiba ✦
      </p>
    );
  }

  return (
    <div className="flex items-center justify-center gap-3 md:gap-4">
      {UNIT_LABELS.map(({ key, label }) => (
        <div key={key} className="countdown-box flex flex-col items-center gap-1">
          <span
            className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-xl text-2xl md:text-3xl font-semibold"
            style={{
              backgroundColor: "var(--color-dark)",
              color: "var(--color-gold)",
              fontFamily: "var(--font-sub-header)",
            }}>
            {String(timeLeft[key]).padStart(2, "0")}
          </span>
          <span
            className="text-[10px] md:text-xs tracking-[0.2em] uppercase"
            style={{ color: "var(--color-dark)" }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
