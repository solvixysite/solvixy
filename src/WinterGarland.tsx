const BULBS = [
  { x: 8, color: "gold", delay: "0s" },
  { x: 22, color: "lime", delay: "0.7s" },
  { x: 36, color: "red", delay: "1.4s" },
  { x: 50, color: "gold", delay: "0.35s" },
  { x: 64, color: "lime", delay: "1.05s" },
  { x: 78, color: "red", delay: "1.75s" },
  { x: 92, color: "gold", delay: "0.5s" },
];

export function WinterGarland({ className = "" }: { className?: string }) {
  return (
    <div className={`winter-header-garland ${className}`} aria-hidden="true">
      <div className="winter-header-wire" />
      {BULBS.map((b, i) => (
        <span
          key={i}
          className={`winter-header-bulb winter-bulb-${b.color}`}
          style={{ left: `${b.x}%`, animationDelay: b.delay }}
        />
      ))}
    </div>
  );
}
