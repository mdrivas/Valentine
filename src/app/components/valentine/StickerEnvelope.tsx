"use client";

import { useState } from "react";
import { cn } from "~/lib/utils";
import {
  STICKER_ENVELOPE_MESSAGE,
  STICKER_SRCS,
} from "./constants";

export function StickerEnvelope() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="mt-32 sm:mt-40 flex flex-col items-center">
      <div className="w-full max-w-sm mx-auto">
        {/* Envelope body */}
        <div className="relative bg-valentine-paper border-2 border-valentine-rose/40 rounded-lg shadow-lg overflow-hidden">
            {/* Envelope flap - lifts up when open */}
            <div
              className={cn(
                "absolute top-0 left-0 right-0 h-16 sm:h-20 origin-top z-10 rounded-t-lg",
                "bg-gradient-to-b from-valentine-pink to-valentine-paper border-b-2 border-valentine-rose/30",
                isOpen && "envelope-flap-open"
              )}
            />

            {/* Content area - pt pushed down so text sits below the envelope flap */}
            <div className="relative pt-24 sm:pt-28 pb-20 sm:pb-24 px-6 sm:px-8 min-h-[200px]">
              {!isOpen ? (
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-valentine-rose/50 rounded-lg transition-transform active:scale-[0.98]"
                  aria-label="Tap to open envelope"
                >
                  <p className="font-handwritten text-xl sm:text-2xl text-valentine-text leading-relaxed pr-16 sm:pr-20 font-semibold">
                    {STICKER_ENVELOPE_MESSAGE}
                  </p>
                  <p className="font-handwritten text-lg sm:text-xl text-valentine-text mt-4 font-semibold">
                    Tap to open 💌
                  </p>
                  {/* Envelope seal - bottom center */}
                  <div className="absolute bottom-6 right-6 sm:right-8 w-14 h-14 rounded-full bg-valentine-rose/25 border-2 border-valentine-rose/60 flex items-center justify-center shadow-md">
                    <span className="text-2xl">💕</span>
                  </div>
                </button>
              ) : (
                <div className="animate-fade-in-up">
                  <p className="font-handwritten text-lg text-valentine-text-soft mb-6">
                    Long-press any sticker to save to Photos, then add to your
                    sticker collection in Messages!
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                    {STICKER_SRCS.map((src, i) => (
                      <StickerCard key={src} src={src} index={i} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
    </section>
  );
}

function StickerCard({ src, index }: { src: string; index: number }) {
  return (
    <div
      className="aspect-square bg-white/80 rounded-xl p-3 shadow-md border border-valentine-rose/20 flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
      style={{
        animationDelay: `${index * 80}ms`,
      }}
    >
      <img
        src={src}
        alt="Sticker"
        className="w-full h-full object-contain select-none"
        draggable={false}
      />
    </div>
  );
}
