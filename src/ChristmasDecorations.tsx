import { useRef } from "react";
import { useWinterPendulum } from "./winterEngine";

const STRING_BULBS = [
  { x: 6, y: 18, color: "gold", delay: "0s" },
  { x: 14, y: 27, color: "red", delay: "0.45s" },
  { x: 22, y: 22, color: "lime", delay: "0.9s" },
  { x: 31, y: 14, color: "gold", delay: "1.35s" },
  { x: 40, y: 24, color: "red", delay: "0.25s" },
  { x: 50, y: 28, color: "lime", delay: "0.7s" },
  { x: 60, y: 22, color: "gold", delay: "1.15s" },
  { x: 69, y: 14, color: "red", delay: "1.6s" },
  { x: 78, y: 23, color: "lime", delay: "0.35s" },
  { x: 86, y: 27, color: "gold", delay: "0.8s" },
  { x: 94, y: 17, color: "red", delay: "1.25s" },
];

const SPARKLES = [
  { left: "10%", top: "24%", delay: "0.2s", size: "sm" },
  { left: "44%", top: "18%", delay: "1.1s", size: "md" },
  { left: "53%", top: "64%", delay: "0.6s", size: "sm" },
  { left: "88%", top: "22%", delay: "1.5s", size: "md" },
  { left: "93%", top: "56%", delay: "0.9s", size: "sm" },
];

export function ChristmasDecorations() {
  const b1 = useRef<SVGSVGElement>(null);
  const b2 = useRef<SVGSVGElement>(null);
  const b3 = useRef<SVGSVGElement>(null);
  useWinterPendulum(b1, 0.05);
  useWinterPendulum(b2, 0.045);
  useWinterPendulum(b3, 0.055);

  return (
    <div className="winter-hero-art" aria-hidden="true">
      <div className="winter-aurora" />

      {/* Twinkling string lights garland along top of hero */}
      <div className="winter-garland-bar">
        <svg viewBox="0 0 100 36" preserveAspectRatio="none" className="winter-garland-wire">
          <path
            d="M0 10 Q15 32 31 14 Q48 34 69 14 Q84 32 100 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
          />
        </svg>
        {STRING_BULBS.map((b, i) => (
          <span
            key={i}
            className={`winter-bulb winter-bulb-${b.color}`}
            style={{ left: `${b.x}%`, top: `${b.y}px`, animationDelay: b.delay }}
          />
        ))}
      </div>

      {/* Sparkle 4-point stars */}
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className={`winter-sparkle winter-sparkle-${s.size}`}
          style={{ left: s.left, top: s.top, animationDelay: s.delay }}
        >
          <svg viewBox="0 0 24 24">
            <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" />
          </svg>
        </span>
      ))}

      {/* Hanging ornaments */}
      <svg ref={b1} className="winter-bauble winter-bauble-one" viewBox="0 0 64 128">
        <line x1="32" y1="0" x2="32" y2="52" className="winter-string" />
        <rect x="25" y="52" width="14" height="8" rx="2" className="winter-gold-fill" />
        <circle cx="32" cy="88" r="26" className="winter-red-fill" />
        <ellipse cx="23" cy="77" rx="7" ry="11" className="winter-bauble-shine" />
        <path d="M12 88 Q32 98 52 88" className="winter-bauble-detail" />
        <circle cx="32" cy="88" r="26" className="winter-bauble-glint" />
      </svg>

      <svg ref={b2} className="winter-bauble winter-bauble-two" viewBox="0 0 56 106">
        <line x1="28" y1="0" x2="28" y2="38" className="winter-string" />
        <rect x="22" y="38" width="12" height="7" rx="2" className="winter-gold-fill" />
        <circle cx="28" cy="70" r="22" className="winter-gold-fill" />
        <ellipse cx="20" cy="61" rx="6" ry="9" className="winter-bauble-shine" />
        <circle cx="28" cy="70" r="22" className="winter-bauble-glint" />
      </svg>

      <svg ref={b3} className="winter-bauble winter-bauble-three" viewBox="0 0 56 116">
        <line x1="28" y1="0" x2="28" y2="48" className="winter-string" />
        <rect x="22" y="48" width="12" height="7" rx="2" className="winter-gold-fill" />
        <circle cx="28" cy="80" r="22" className="winter-lime-fill" />
        <ellipse cx="20" cy="71" rx="6" ry="9" className="winter-bauble-shine" />
        <circle cx="28" cy="80" r="22" className="winter-bauble-glint" />
      </svg>

      {/* Richer layered Christmas tree with glowing star, lights & snow mound */}
      <svg className="winter-tree" viewBox="0 0 220 260">
        <ellipse cx="110" cy="242" rx="88" ry="12" className="winter-ground" />
        <rect x="97" y="206" width="26" height="34" rx="4" className="winter-wood-fill" />
        <polygon points="110,88 32,208 188,208" className="winter-evergreen-fill" />
        <polygon points="110,56 48,158 172,158" className="winter-evergreen-fill" />
        <polygon points="110,28 68,108 152,108" className="winter-evergreen-fill" />
        <path d="M74 96 Q110 112 146 96" className="winter-garland" />
        <path d="M56 146 Q110 166 164 146" className="winter-garland" />
        <path d="M40 194 Q110 214 180 194" className="winter-garland" />
        <circle cx="90" cy="92" r="4" className="winter-tree-light winter-gold-fill" />
        <circle cx="128" cy="96" r="4" className="winter-tree-light winter-red-fill" />
        <circle cx="76" cy="144" r="4.5" className="winter-tree-light winter-lime-fill" />
        <circle cx="112" cy="152" r="4.5" className="winter-tree-light winter-gold-fill" />
        <circle cx="146" cy="144" r="4.5" className="winter-tree-light winter-red-fill" />
        <circle cx="64" cy="192" r="5" className="winter-tree-light winter-red-fill" />
        <circle cx="104" cy="198" r="5" className="winter-tree-light winter-lime-fill" />
        <circle cx="142" cy="192" r="5" className="winter-tree-light winter-gold-fill" />
        <polygon
          points="110,8 115,20 128,20 118,28 122,40 110,33 98,40 102,28 92,20 105,20"
          className="winter-tree-star winter-gold-fill"
        />
      </svg>

      {/* Refined reindeer */}
      <svg className="winter-reindeer" viewBox="0 0 190 190">
        <ellipse cx="95" cy="176" rx="64" ry="9" className="winter-ground" />
        <path d="M126 52 L134 26 M134 26 L124 14 M134 26 L146 18" className="winter-antlers" />
        <path d="M138 52 L152 28 M152 28 L145 14 M152 28 L164 22" className="winter-antlers" />
        <ellipse cx="88" cy="118" rx="40" ry="24" className="winter-reindeer-fill" />
        <path d="M62 134 L54 172 M80 138 L78 172 M104 138 L104 172 M118 134 L126 172" className="winter-legs" />
        <path d="M116 106 L128 68 L144 68 L140 104 Z" className="winter-reindeer-fill" />
        <ellipse cx="142" cy="70" rx="20" ry="15" className="winter-reindeer-fill" />
        <ellipse cx="159" cy="73" rx="8" ry="6" className="winter-muzzle" />
        <circle cx="164" cy="71" r="4.5" className="winter-nose" />
        <circle cx="146" cy="65" r="2.4" className="winter-eye" />
        <path d="M122 92 Q134 99 144 91" className="winter-scarf" />
        <path d="M122 96 L112 118" className="winter-scarf-tail" />
        <path d="M48 112 Q39 102 48 96" className="winter-tail" />
      </svg>
    </div>
  );
}
