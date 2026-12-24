import { useEffect, useRef } from "react";
import { getWinterPointerState, subscribeWinterPointer } from "./winterEngine";

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  opacity: number;
  depth: number;
}

export function SnowFall({ variant = "home" }: { variant?: "home" | "inner" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];

    const createFlakes = (w: number, h: number): Flake[] => {
      const isMobile = w < 768;
      const count =
        variant === "home"
          ? isMobile
            ? 28
            : 70
          : isMobile
            ? 12
            : 28;
      const list: Flake[] = [];
      for (let i = 0; i < count; i++) {
        const depth = i % 3;
        const scale = variant === "inner" ? 0.72 : 1;
        const r =
          (depth === 0
            ? 1.2 + Math.random() * 0.9
            : depth === 1
              ? 2 + Math.random() * 1.2
              : 3.1 + Math.random() * 1.6) * scale;
        const vy =
          depth === 0
            ? 0.35 + Math.random() * 0.25
            : depth === 1
              ? 0.65 + Math.random() * 0.35
              : 1.0 + Math.random() * 0.5;
        const opacity =
          (depth === 0
            ? 0.22 + Math.random() * 0.18
            : depth === 1
              ? 0.38 + Math.random() * 0.22
              : 0.55 + Math.random() * 0.28) * (variant === "inner" ? 0.75 : 1);
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r,
          vy,
          vx: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2,
          opacity,
          depth,
        });
      }
      return list;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (flakes.length === 0) {
        flakes = createFlakes(width, height);
      }
    };

    resize();

    let isLight =
      document.documentElement.dataset.theme === "light" ||
      document.body.dataset.theme === "light";

    const themeObserver = new MutationObserver(() => {
      isLight =
        document.documentElement.dataset.theme === "light" ||
        document.body.dataset.theme === "light";
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const unsubPointer = subscribeWinterPointer();
    let lastTime = performance.now();
    const tick = (now: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const ptr = getWinterPointerState();

      for (const f of flakes) {
        f.phase += 0.015 * dt;
        let pushX = ptr.scrollVy * (f.depth + 1) * 0.06;
        let pushY = 0;
        if (ptr.active) {
          const dx = f.x - ptr.x;
          const dy = f.y - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 0.1) {
            const force = (1 - dist / 130) * (f.depth + 1) * 0.9;
            pushX += (dx / dist) * force + ptr.vx * 0.08 * (1 - dist / 130);
            pushY += (dy / dist) * force + ptr.vy * 0.04 * (1 - dist / 130);
          }
        }
        f.y += (f.vy + pushY) * dt;
        f.x += (f.vx + Math.sin(f.phase) * 0.28 + pushX) * dt;

        if (f.y > height + f.r) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }
        if (f.x > width + f.r) f.x = -f.r;
        if (f.x < -f.r) f.x = width + f.r;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (isLight) {
          const alpha = Math.min(0.95, Math.max(0.75, f.opacity + 0.35));
          ctx.fillStyle = `rgba(232, 241, 250, ${alpha})`;
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(111, 143, 179, ${alpha * 0.85})`;
          ctx.stroke();
          if (f.r >= 4) {
            ctx.beginPath();
            for (let a = 0; a < 3; a++) {
              const ang = (a * Math.PI) / 3;
              ctx.moveTo(f.x - Math.cos(ang) * f.r, f.y - Math.sin(ang) * f.r);
              ctx.lineTo(f.x + Math.cos(ang) * f.r, f.y + Math.sin(ang) * f.r);
            }
            ctx.strokeStyle = `rgba(111, 143, 179, 0.75)`;
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = `rgba(240, 223, 189, ${f.opacity})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onVisibility = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      unsubPointer();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`winter-snow-canvas winter-snow-canvas-${variant}`}
      aria-hidden="true"
    />
  );
}
