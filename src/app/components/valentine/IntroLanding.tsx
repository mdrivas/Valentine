"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AUDIO_SRC,
  AUDIO_START_TIME,
  INTRO_LYRICS,
  INTRO_VIDEOS,
} from "./constants";

interface IntroLandingProps {
  onComplete: () => void;
}

// Beat break window (relative to AUDIO_START_TIME)
const BEAT_START = 13; // 2:25
const BEAT_END = 22; // 2:34

type Phase = "landing" | "heart" | "lyrics";

export function IntroLanding({ onComplete }: IntroLandingProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [phase, setPhase] = useState<Phase>("landing");
  const [activeLyric, setActiveLyric] = useState(-1);
  const [showBeat, setShowBeat] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  const handleClick = useCallback(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.currentTime = AUDIO_START_TIME;
    audioRef.current = audio;
    void audio.play();

    // Phase 1: fade out landing text, show heart
    setPhase("heart");

    // Phase 2: after heart animation, show lyrics
    setTimeout(() => setPhase("lyrics"), 2600);
  }, []);

  // Sync lyrics to audio time
  useEffect(() => {
    if (phase !== "lyrics") return;
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      const elapsed = audio.currentTime - AUDIO_START_TIME;

      const idx = INTRO_LYRICS.findIndex(
        (l) => elapsed >= l.start && elapsed < l.end
      );
      setActiveLyric(idx);

      setShowBeat(elapsed >= BEAT_START && elapsed < BEAT_END);

      const lastLyric = INTRO_LYRICS[INTRO_LYRICS.length - 1]!;
      if (elapsed >= lastLyric.end + 1) {
        setFadingOut(true);
        window.scrollTo(0, 0);
        setTimeout(onComplete, 800);
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    return () => audio.removeEventListener("timeupdate", onTimeUpdate);
  }, [phase, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-700 ${
        fadingOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Layer 1: Lyrics screen (always mounted behind, revealed by heart doors) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center valentine-bg">
        {phase === "lyrics" && (
          <div className="relative flex flex-col items-center justify-center w-full h-full px-4 sm:px-8">
            {INTRO_LYRICS.map((lyric, i) => {
              const videoCount = lyric.videos.length;
              return (
                <div
                  key={i}
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-4 sm:gap-6 px-4 transition-opacity duration-500 ${
                    activeLyric === i ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center gap-3 ${
                      videoCount === 1 ? "w-48 sm:w-64" :
                      videoCount === 2 ? "w-64 sm:w-80" :
                      "w-72 sm:w-[28rem]"
                    }`}
                  >
                    {lyric.videos.map((vidIdx) => (
                      <div
                        key={vidIdx}
                        className="flex-1 aspect-[9/16] max-h-[50vh] rounded-2xl overflow-hidden shadow-lg border-2 border-white/40"
                      >
                        <video
                          src={INTRO_VIDEOS[vidIdx]}
                          className="w-full h-full object-cover"
                          autoPlay
                          loop
                          muted
                          playsInline
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col items-center gap-1 text-center">
                    <p className="font-handwritten text-3xl sm:text-5xl text-valentine-rose leading-tight">
                      {lyric.spanish}
                    </p>
                    <p className="font-handwritten text-lg sm:text-2xl text-valentine-text-soft">
                      {lyric.english}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Musical notes during beat break */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
                showBeat ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="beat-note-bob text-5xl sm:text-7xl">&#9835;</span>
            </div>
          </div>
        )}
      </div>

      {/* Layer 2: Heart door overlay */}
      {phase !== "lyrics" && (
        <div className="absolute inset-0 z-10">
          {/* Left door */}
          <div
            className={`absolute top-0 left-0 w-1/2 h-full valentine-bg ${
              phase === "heart" ? "heart-door-left" : ""
            }`}
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 40%, 80% 50%, 100% 70%, 100% 100%, 0 100%)" }}
          />
          {/* Right door */}
          <div
            className={`absolute top-0 right-0 w-1/2 h-full valentine-bg ${
              phase === "heart" ? "heart-door-right" : ""
            }`}
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 70%, 20% 50%, 0 40%)" }}
          />

          {/* Heart silhouette at the seam */}
          {phase === "heart" && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg
                viewBox="0 0 100 100"
                className="w-24 h-24 sm:w-32 sm:h-32 heart-pulse-grow"
              >
                <path
                  d="M50 88 C25 65 5 50 5 32 C5 18 15 8 28 8 C36 8 44 13 50 22 C56 13 64 8 72 8 C85 8 95 18 95 32 C95 50 75 65 50 88Z"
                  fill="hsl(350, 45%, 75%)"
                />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* Layer 3: Landing text (above doors) */}
      {phase === "landing" && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
          <div className="flex flex-col items-center gap-8">
            <h1 className="font-handwritten text-6xl sm:text-8xl text-valentine-rose animate-fade-in-up">
              Hey baby :)
            </h1>
            <button
              onClick={handleClick}
              className="opacity-0 animate-fade-in-up-delayed font-handwritten text-2xl sm:text-3xl
                px-8 py-3 rounded-full
                bg-[hsl(var(--valentine-rose))] text-white
                shadow-md hover:shadow-lg
                hover:scale-105 active:scale-95
                transition-all duration-200
                focus:outline-none"
            >
              click me!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
