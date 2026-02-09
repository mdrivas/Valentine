"use client";

import { cn } from "~/lib/utils";
import { useScrollReveal } from "./useScrollReveal";
import { LINES, HIGHLIGHT_PHRASE } from "./constants";

function renderLineWithHighlight(line: string) {
  if (!line.includes(HIGHLIGHT_PHRASE)) return line;
  const [before, after] = line.split(HIGHLIGHT_PHRASE);
  return (
    <>
      {before}
      <span className="highlight-baile">{HIGHLIGHT_PHRASE}</span>
      {after}
    </>
  );
}

export function ValentineMessage() {
  const line1 = useScrollReveal(0.2);
  const line2 = useScrollReveal(0.2);
  const line3 = useScrollReveal(0.2);

  return (
    <div className="space-y-20 sm:space-y-24">
      <p
        ref={line1.ref}
        className={cn(
          "text-4xl sm:text-6xl md:text-6xl text-valentine-text leading-relaxed transition-all duration-700 font-handwritten",
          line1.visible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-6"
        )}
      >
        {renderLineWithHighlight(LINES[0]!)}
      </p>
      <p
        ref={line2.ref}
        className={cn(
          "text-4xl sm:text-6xl md:text-6xl text-valentine-text leading-relaxed transition-all duration-700 font-handwritten",
          line2.visible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-6"
        )}
      >
        {renderLineWithHighlight(LINES[1]!)}
      </p>
      <p
        ref={line3.ref}
        className={cn(
          "text-4xl sm:text-6xl md:text-6xl text-valentine-text leading-relaxed transition-all duration-700 font-handwritten",
          line3.visible ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-6"
        )}
      >
        {renderLineWithHighlight(LINES[2]!)}
      </p>
    </div>
  );
}
