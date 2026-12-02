"use client";

import { useState } from "react";

type InvitationCurtainProps = {
  onOpen: () => void;
};

export default function InvitationCurtain({
  onOpen,
}: InvitationCurtainProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);

    window.dispatchEvent(new Event("start-wedding-music"));

    setTimeout(() => {
      onOpen();
    }, 1100);
  };

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden ${
        isOpening ? "pointer-events-none" : ""
      }`}
    >
      {/* Gold border */}
      <div className="pointer-events-none absolute inset-3 z-40 rounded-[2rem] border border-[#d4af37]/50 sm:inset-5" />

      {/* LEFT CURTAIN */}
      <div
        className={`absolute inset-y-0 left-0 z-20 w-1/2 origin-left bg-gradient-to-r from-[#8f3f22] via-[#b85f32] to-[#8a381d] shadow-[15px_0_40px_rgba(80,35,15,0.35)] transition-transform duration-[1100ms] ease-in-out ${
          isOpening ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black/20 to-transparent" />

        <div className="absolute inset-y-0 right-8 w-px bg-[#d4af37]/25 sm:right-12" />

        <div className="absolute inset-y-0 right-16 w-px bg-[#f4c7a1]/15 sm:right-24" />
      </div>

      {/* RIGHT CURTAIN */}
      <div
        className={`absolute inset-y-0 right-0 z-20 w-1/2 origin-right bg-gradient-to-l from-[#8f3f22] via-[#b85f32] to-[#8a381d] shadow-[-15px_0_40px_rgba(80,35,15,0.35)] transition-transform duration-[1100ms] ease-in-out ${
          isOpening ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black/20 to-transparent" />

        <div className="absolute inset-y-0 left-8 w-px bg-[#d4af37]/25 sm:left-12" />

        <div className="absolute inset-y-0 left-16 w-px bg-[#f4c7a1]/15 sm:left-24" />
      </div>

      {/* CENTER INVITATION */}
      <div
        className={`absolute inset-0 z-30 flex items-center justify-center px-6 transition-opacity duration-300 ${
          isOpening ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex w-full max-w-sm flex-col items-center text-center text-[#fff8f2]">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d4af37]/70" />
            <span className="text-xl text-[#d4af37]">✦</span>
            <span className="h-px w-10 bg-[#d4af37]/70" />
          </div>

          <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.45em] text-[#f4c7a1]">
            A Special Invitation
          </p>

          <h1 className="font-serif text-5xl leading-none tracking-wide sm:text-6xl">
            Akarsh
          </h1>

          <span className="my-3 font-serif text-2xl text-[#d4af37]">
            ♥
          </span>

          <h1 className="font-serif text-5xl leading-none tracking-wide sm:text-6xl">
            Priya
          </h1>

          <div className="my-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d4af37]/60" />
            <span className="text-sm text-[#d4af37]">✦</span>
            <span className="h-px w-10 bg-[#d4af37]/60" />
          </div>

          <p className="mb-8 text-sm tracking-[0.2em] text-[#f9dfca]">
            ARE GETTING ENGAGED
          </p>

          <button
            type="button"
            onClick={handleOpen}
            className="group relative overflow-hidden rounded-full border border-[#d4af37]/80 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-[#fff8f2] transition-all duration-300 hover:border-[#d4af37] hover:bg-[#d4af37]/10 active:scale-95"
          >
            <span className="relative z-10">
              Open Invitation <span className="ml-1">♥</span>
            </span>

            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#d4af37]/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </button>

          <p className="mt-5 text-[9px] uppercase tracking-[0.3em] text-[#f4c7a1]">
            Tap to open
          </p>
        </div>
      </div>
    </div>
  );
}