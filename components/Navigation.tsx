import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type NavigationProps = {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
};

export function Navigation({ index, total, onPrev, onNext, className }: NavigationProps) {
  return (
    <div
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50",
        "neu-surface neu-interactive",
        "rounded-full px-3 py-2 flex items-center gap-2",
        className
      )}
      role="toolbar"
      aria-label="Slide navigation"
    >
      <Button variant="ghost" onClick={onPrev} aria-label="Previous slide" className="neu-interactive rounded-full">
        ←
      </Button>
      <div className="text-sm tabular-nums min-w-12 text-center">
        {index + 1} / {total}
      </div>
      <Button variant="ghost" onClick={onNext} aria-label="Next slide" className="neu-interactive rounded-full">
        →
      </Button>
    </div>
  );
}

export default Navigation;


