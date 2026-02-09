"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "~/lib/utils";
import {
  IntroLanding,
  ValentineMessage,
  ScrollDownIndicator,
  ValentineImages,
  ValentineQuestion,
  CelebrationOverlay,
  StickerEnvelope,
  TITLE,
} from "./valentine";

export default function ValentinePage() {
  const [started, setStarted] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [celebration, setCelebration] = useState(false);
  const [calm, setCalm] = useState(false);
  const celebrationRef = useRef(false);
  const belowSectionRef = useRef<HTMLElement>(null);

  const triggerCelebration = useCallback(() => {
    if (celebrationRef.current) return;
    celebrationRef.current = true;
    setAnswered(true);
    setCelebration(true);
  }, []);

  const handleCelebrationDone = useCallback(() => {
    setCalm(true);
    setCelebration(false);
  }, []);

  // Auto-scroll to below section when calm (celebration ends at 2s)
  useEffect(() => {
    if (!calm) return;
    const el = belowSectionRef.current;
    if (!el) return;

    const t = setTimeout(() => {
      const startY = window.scrollY;
      const targetY =
        el.getBoundingClientRect().top + window.scrollY - 24;
      const distance = targetY - startY;
      const duration = 1800; // 1.8s slow smooth scroll
      const startTime = performance.now();

      function scrollStep(currentTime: number) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        window.scrollTo(0, startY + distance * easeProgress);
        if (progress < 1) requestAnimationFrame(scrollStep);
      }
      requestAnimationFrame(scrollStep);
    }, 100);
    return () => clearTimeout(t);
  }, [calm]);

  return (
    <>
      {!started && <IntroLanding onComplete={() => setStarted(true)} />}

      <main
        className={cn(
          "min-h-screen transition-colors duration-1000",
          calm ? "valentine-bg-calm" : "valentine-bg"
        )}
      >
        <div className="mx-auto max-w-4xl px-6 sm:px-10 pb-32 font-handwritten">
          {/* First view: title centered in viewport */}
          <section className="min-h-screen flex items-center justify-center">
            <h1 className="text-7xl sm:text-9xl font-handwritten text-valentine-text animate-fade-in-up">
              {TITLE}
            </h1>
          </section>

          {/* Message lines — below the fold, fade in on scroll */}
          <section className="py-16 sm:py-24">
            <ValentineMessage />
          </section>

          <ScrollDownIndicator />

          {/* Images — further below, user must scroll to see */}
          <section className="pt-12">
            <ValentineImages />
          </section>

          <ValentineQuestion
            onYes={triggerCelebration}
            disabled={answered}
          />

          {calm && (
            <section
              ref={belowSectionRef}
              className="mt-24"
              aria-label="Message and stickers"
            >
              <div className="text-center">
                <p className="font-handwritten text-3xl sm:text-4xl text-valentine-rose">
                  Te amo. 💕
                </p>
                <p className="font-handwritten text-3xl sm:text-4xl text-valentine-rose mt-2">
                  -Matt
                </p>
              </div>
              <StickerEnvelope />
            </section>
          )}
        </div>
      </main>

      <CelebrationOverlay
        active={celebration}
        calming={calm}
        onDone={handleCelebrationDone}
      />
    </>
  );
}
