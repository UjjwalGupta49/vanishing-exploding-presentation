import React, { useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

export type SlideDeckProps = {
  index: number;
  onIndexChange: (nextIndex: number) => void;
  children: React.ReactNode[] | React.ReactNode;
  className?: string;
  showProgress?: boolean;
};

/**
 * Horizontal, snap-style slide deck that behaves like a presentation.
 * Disables native page scroll and supports arrow key navigation via parent.
 */
export function SlideDeck({ index, onIndexChange, children, className, showProgress = true }: SlideDeckProps) {
  const slides = useMemo(() => React.Children.toArray(children), [children]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Lock body scroll
  useEffect(() => {
    const { overflow, height } = document.body.style;
    document.body.style.overflow = "hidden";
    document.body.style.height = "100vh";
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.height = height;
    };
  }, []);

  // Keep container translated to the active slide
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const x = index * window.innerWidth;
    container.scrollTo({ left: x, behavior: "smooth" });
    // Move focus to active slide for accessibility
    const el = slideRefs.current[index];
    if (el) {
      el.focus({ preventScroll: true });
    }
  }, [index]);

  // Handle wheel horizontal navigation on trackpads
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        if (e.deltaX > 30 && index < slides.length - 1) onIndexChange(index + 1);
        if (e.deltaX < -30 && index > 0) onIndexChange(index - 1);
      }
    };
    container.addEventListener("wheel", onWheel, { passive: false });
    return () => container.removeEventListener("wheel", onWheel as EventListener);
  }, [index, slides.length, onIndexChange]);

  return (
    <div className={cn("relative w-screen h-screen overflow-hidden", className)}>
      <div
        ref={containerRef}
        className={cn(
          "w-screen h-screen overflow-x-hidden overflow-y-hidden",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "snap-x snap-mandatory",
          "flex"
        )}
      >
        {slides.map((child, i) => (
          <div
            key={i}
            className="w-screen h-screen flex-shrink-0 snap-center"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${i + 1} of ${slides.length}`}
            tabIndex={-1}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
          >
            {child}
          </div>
        ))}
      </div>

      {showProgress ? (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-foreground/70">
          {index + 1} / {slides.length}
        </div>
      ) : null}
    </div>
  );
}

export default SlideDeck;


