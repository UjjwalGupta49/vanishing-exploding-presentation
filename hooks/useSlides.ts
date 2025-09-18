import { useCallback, useEffect, useMemo, useState } from "react";

export function useSlides(totalSlides: number) {
  const [index, setIndex] = useState(0);

  const clamp = useCallback(
    (i: number) => Math.max(0, Math.min(totalSlides - 1, i)),
    [totalSlides]
  );

  const next = useCallback(() => setIndex((i) => clamp(i + 1)), [clamp]);
  const prev = useCallback(() => setIndex((i) => clamp(i - 1)), [clamp]);
  const goto = useCallback((i: number) => setIndex(clamp(i)), [clamp]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") next();
      if (e.key === "ArrowLeft" || e.key === "PageUp") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  // Touch swipe
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let active = false;
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      active = true;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!active) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
        active = false;
        if (dx < 0) next();
        if (dx > 0) prev();
      }
    };
    const onTouchEnd = () => {
      active = false;
    };
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove as any);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [next, prev]);

  // Deep-linking via hash: #slide-1
  useEffect(() => {
    const readHash = () => {
      const match = window.location.hash.match(/slide-(\d+)/);
      if (match) goto(Number(match[1]) - 1);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [goto]);

  useEffect(() => {
    const n = index + 1;
    const hash = `#slide-${n}`;
    if (window.location.hash !== hash) {
      history.replaceState(null, "", hash);
    }
  }, [index]);

  return useMemo(
    () => ({ index, setIndex, next, prev, goto, total: totalSlides }),
    [index, next, prev, goto, totalSlides]
  );
}

export type UseSlides = ReturnType<typeof useSlides>;


