import { useEffect, type RefObject } from "react";
import { isWinterThemeActive } from "./winter";

export interface WinterPointerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  active: boolean;
  scrollVy: number;
  bursts: Array<{ x: number; y: number; life: number }>;
}

const state: WinterPointerState = {
  x: -9999,
  y: -9999,
  vx: 0,
  vy: 0,
  active: false,
  scrollVy: 0,
  bursts: [],
};

let refCount = 0;
let lastScrollY = 0;

function isIgnoredTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.closest(".lightbox, [role='dialog']")) return true;
  return false;
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest("a, button, input, textarea, select, [role='button']"));
}

function onPointerMove(e: PointerEvent) {
  if (document.hidden || isIgnoredTarget(e.target)) {
    state.active = false;
    return;
  }
  const nx = e.clientX;
  const ny = e.clientY;
  if (state.active) {
    state.vx = Math.max(-40, Math.min(40, (nx - state.x) * 0.6));
    state.vy = Math.max(-40, Math.min(40, (ny - state.y) * 0.6));
  }
  state.x = nx;
  state.y = ny;
  state.active = true;
}

function onPointerDown(e: PointerEvent) {
  if (document.hidden || isIgnoredTarget(e.target)) return;
  state.x = e.clientX;
  state.y = e.clientY;
  state.active = true;
  if (!isInteractiveTarget(e.target) && state.bursts.length < 6) {
    state.bursts.push({ x: e.clientX, y: e.clientY, life: 1 });
  }
}

function onPointerUp() {
  state.vx *= 0.4;
  state.vy *= 0.4;
}

function onScroll() {
  const y = window.scrollY;
  const dy = y - lastScrollY;
  lastScrollY = y;
  state.scrollVy = Math.max(-24, Math.min(24, dy * 0.35));
}

export function subscribeWinterPointer(): () => void {
  if (!isWinterThemeActive()) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  if (refCount === 0) {
    lastScrollY = window.scrollY;
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  refCount++;

  return () => {
    refCount--;
    if (refCount <= 0) {
      refCount = 0;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      state.active = false;
    }
  };
}

export function getWinterPointerState(): WinterPointerState {
  state.vx *= 0.92;
  state.vy *= 0.92;
  state.scrollVy *= 0.9;
  for (let i = state.bursts.length - 1; i >= 0; i--) {
    state.bursts[i].life -= 0.035;
    if (state.bursts[i].life <= 0) state.bursts.splice(i, 1);
  }
  return state;
}

export function useWinterPendulum(ref: RefObject<HTMLElement | SVGElement | null>, strength = 0.14) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !isWinterThemeActive()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const unsub = subscribeWinterPointer();
    let angle = 0;
    let omega = 0;
    let rafId = 0;
    let visible = true;
    let cachedRect = el.getBoundingClientRect();

    const updateRect = () => {
      cachedRect = el.getBoundingClientRect();
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    window.addEventListener("resize", updateRect, { passive: true });
    window.addEventListener("scroll", updateRect, { passive: true });

    const step = () => {
      if (!document.hidden && visible) {
        if (state.active) {
          const cx = cachedRect.left + cachedRect.width * 0.5;
          const cy = cachedRect.top + cachedRect.height * 0.65;
          const dx = state.x - cx;
          const dy = state.y - cy;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const falloff = 1 - dist / 145;
            omega += state.vx * strength * falloff;
          }
        }
        // Fast, responsive damped harmonic pendulum
        const restoring = -0.14 * angle;
        omega = (omega + restoring) * 0.92;
        angle = Math.max(-34, Math.min(34, angle + omega));
        el.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", updateRect);
      window.removeEventListener("scroll", updateRect);
      unsub();
    };
  }, [ref, strength]);
}
