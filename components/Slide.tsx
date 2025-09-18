import React from "react";
import { cn } from "@/lib/utils";

export type SlideProps = {
  title?: string;
  className?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
};

/**
 * A full-screen slide with a centered content surface.
 * Designed to be used inside SlideDeck; renders a neumorphic card surface.
 */
export function Slide({ title, className, children, footer }: SlideProps) {
  return (
    <section
      className={cn(
        "w-screen h-screen flex items-center justify-center p-2 sm:p-6",
        "bg-background text-foreground",
        className
      )}
      role="group"
      aria-roledescription="slide"
      aria-label={title}
    >
      <div
        className={cn(
          "w-full h-full max-w-[1200px] max-h-[800px]",
          "md:max-w-[1400px] md:max-h-[900px]",
          "rounded-xl",
          "neu-surface",
          "px-4 sm:px-10 py-6 sm:py-10",
          "grid content-start overflow-auto"
        )}
      >
        {title ? (
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight mb-4 sm:mb-6">
            {title}
          </h2>
        ) : null}
        <div className="prose prose-neutral dark:prose-invert max-w-none text-base sm:text-lg">
          {children}
        </div>
        {footer ? <div className="mt-6 sm:mt-8">{footer}</div> : null}
      </div>
    </section>
  );
}

export default Slide;


