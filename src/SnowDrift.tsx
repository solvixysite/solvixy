export function SnowDrift({
  variant = 0,
  flip = false,
  className = "",
}: {
  variant?: 0 | 1 | 2;
  flip?: boolean;
  className?: string;
}) {
  const paths = [
    "M0,24 C180,4 360,42 560,18 C760,-2 960,38 1180,16 C1300,6 1380,18 1440,22 L1440,48 L0,48 Z",
    "M0,18 C220,40 420,4 660,26 C880,44 1100,8 1440,24 L1440,48 L0,48 Z",
    "M0,28 C160,12 340,38 520,20 C720,2 940,36 1160,14 C1300,4 1390,22 1440,26 L1440,48 L0,48 Z",
  ];
  return (
    <div
      className={`winter-snow-drift ${flip ? "winter-snow-drift-flip" : ""} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
        <path d={paths[variant]} className="winter-snow-drift-path" />
      </svg>
    </div>
  );
}
