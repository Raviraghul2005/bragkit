import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

export const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** True when the visitor asked for less motion. Call it in the browser only. */
export function prefersReducedMotion(): boolean {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * `static`: the finished state. It is what the server renders, what reduced motion keeps, and what
 * an exhibit shows whenever its entrance cannot play. `run`: play the entrance, from an earlier state
 * (CSS animations with `backwards` fill, so the finished state is never hidden beforehand).
 */
export type Phase = "static" | "run";

/**
 * Plays an entrance once: when the element is on screen at mount, or when it starts to scroll into
 * view. If it is already mostly on screen when it is first seen (a fast scroll or a jump to an
 * anchor), the entrance is skipped and the finished state stays, so nobody sees zeros or blanks.
 * `maxSeen` is how much of the element may already be visible for the entrance to still play.
 */
export function useReveal<T extends Element>(maxSeen = 0.5): [RefObject<T | null>, Phase] {
  const ref = useRef<T | null>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return;
    if (r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) {
      setPhase("run");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries.find((x) => x.isIntersecting);
        if (!e) return;
        io.disconnect();
        const view = e.rootBounds?.height ?? innerHeight;
        const seen = e.intersectionRect.height / Math.max(1, Math.min(e.boundingClientRect.height, view));
        if (seen <= maxSeen) setPhase("run");
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [maxSeen]);

  return [ref, phase];
}

/** True after the first client render. Use it for anything the server cannot know. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

interface PointerLike {
  clientX: number;
  clientY: number;
}

/**
 * Tilts an element toward the pointer by writing CSS variables straight to it (no re-render):
 * `--bk-rx` / `--bk-ry` in degrees, `--bk-gx` / `--bk-gy` as the pointer position in percent.
 */
export function tiltToward(el: HTMLElement, e: PointerLike, max = 10): void {
  if (prefersReducedMotion()) return;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  el.style.setProperty("--bk-ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
  el.style.setProperty("--bk-rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
  el.style.setProperty("--bk-gx", `${(x * 100).toFixed(1)}%`);
  el.style.setProperty("--bk-gy", `${(y * 100).toFixed(1)}%`);
}

export function untilt(el: HTMLElement): void {
  for (const name of ["--bk-rx", "--bk-ry", "--bk-gx", "--bk-gy"]) el.style.removeProperty(name);
}
