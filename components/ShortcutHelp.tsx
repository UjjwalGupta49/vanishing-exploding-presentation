import React from "react";
import { cn } from "@/lib/utils";

export default function ShortcutHelp({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts help"
      onClick={onClose}
    >
      <div
        className={cn(
          "neu-surface rounded-xl px-6 py-5 max-w-lg w-[90%]",
          "text-sm text-foreground"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold mb-3">Keyboard shortcuts</h3>
        <ul className="space-y-2">
          <li>
            <span className="font-mono">→ / PageDown</span> — Next slide
          </li>
          <li>
            <span className="font-mono">← / PageUp</span> — Previous slide
          </li>
          <li>
            <span className="font-mono">H / ?</span> — Toggle help
          </li>
        </ul>
      </div>
    </div>
  );
}


