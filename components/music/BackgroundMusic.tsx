"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const handlePlayMusic = () => {
      const audio = audioRef.current;

      if (!audio) return;

      audio.volume = 0.35;

      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    window.addEventListener("start-wedding-music", handlePlayMusic);

    return () => {
      window.removeEventListener("start-wedding-music", handlePlayMusic);
    };
  }, []);

const toggleMusic = async () => {
  const audio = audioRef.current;

  if (!audio) return;

  if (audio.paused) {
    try {
      audio.volume = 0.35;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  } else {
    audio.pause();
    setIsPlaying(false);
  }
};

  return (
    <>
      <audio
        ref={audioRef}
        src={assetPath("/audio/engagement-music.mp3")}
        loop
        preload="auto"
      />

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af37]/70 bg-gradient-to-br from-[#fff8f2] to-[#f4c7a1] shadow-[0_8px_30px_rgba(130,70,35,0.2)] transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {/* Outer ring */}
        <span
          className={`absolute inset-1 rounded-full border border-[#d4af37]/40 ${
            isPlaying ? "animate-spin [animation-duration:6s]" : ""
          }`}
        />

        {/* Inner medallion */}
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#fff8f2] text-[#a84f27]">
          <span
            className={`text-lg leading-none ${
              isPlaying ? "animate-pulse" : ""
            }`}
          >
            {isPlaying ? "♫" : "♪"}
          </span>
        </span>

        {/* Glow */}
        {isPlaying && (
          <span className="absolute inset-0 -z-10 rounded-full bg-[#d4af37]/20 blur-xl" />
        )}
      </button>
    </>
  );
}