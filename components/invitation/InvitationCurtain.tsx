
"use client";

import { useEffect, useState } from "react";

import {
  invitationConfig,
  type InvitationView,
} from "@/config/invitation";
import { eventDetails } from "@/lib/event";
import { getInvitationView } from "@/lib/getInvitationView";

type InvitationCurtainProps = {
  onOpen: () => void;
};

export default function InvitationCurtain({
  onOpen,
}: InvitationCurtainProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [view, setView] = useState<InvitationView>("guest");

  useEffect(() => {
    setView(getInvitationView());
  }, []);

  const handleOpen = () => {
    if (isOpening) return;

    setIsOpening(true);

    // Start music
    window.dispatchEvent(new Event("start-wedding-music"));

    // Reveal the actual website after curtain animation
    setTimeout(() => {
      onOpen();
    }, 1450);
  };

  const firstName =
    view === "bride"
      ? eventDetails.couple.bride
      : eventDetails.couple.groom;

  const secondName =
    view === "bride"
      ? eventDetails.couple.groom
      : eventDetails.couple.bride;

  // Kept here because your view system already uses this configuration.
  // This also ensures the curtain remains compatible with the
  // bride / groom / guest invitation views.
  invitationConfig[view].heroImage;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden ${
        isOpening ? "pointer-events-none" : ""
      }`}
    >
      {/* ========================================================= */}
      {/* DARK STAGE BACKDROP                                        */}
      {/* ========================================================= */}

      {/* <div className="absolute inset-0 bg-[#24100b]" /> */}

      {/* Subtle warm glow behind the curtains */}
      {/* <div
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[80vh] w-[45vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d47a4b]/10 blur-[100px] transition-opacity duration-1000 ${
          isOpening ? "opacity-100" : "opacity-0"
        }`}
      /> */}

      {/* ========================================================= */}
      {/* GOLD FRAME                                                 */}
      {/* ========================================================= */}

      <div className="pointer-events-none absolute inset-3 z-[70] rounded-[2rem] border border-[#d4af37]/50 sm:inset-5" />

      <div className="pointer-events-none absolute inset-5 z-[70] rounded-[1.7rem] border border-[#f4c7a1]/10 sm:inset-7" />

      {/* ========================================================= */}
      {/* LEFT CURTAIN                                               */}
      {/* ========================================================= */}

      <div
        className={`absolute inset-y-0 left-0 z-20 w-1/2 origin-left overflow-visible transition-transform duration-[1550ms] ${
          isOpening ? "scale-x-[0.27]" : "scale-x-100"
        }`}
        style={{
          transitionTimingFunction:
            "cubic-bezier(0.77, 0, 0.175, 1)",
        }}
      >
        {/* Fabric */}
        <div className="absolute inset-0 overflow-hidden bg-gradient-to-r from-[#5c2115] via-[#a84f2b] to-[#7b301b]">
          {/* Large fabric folds */}
          <div className="absolute inset-y-0 left-[2%] w-[9%] bg-gradient-to-r from-black/40 via-[#d47a4b]/20 to-black/25" />

          <div className="absolute inset-y-0 left-[13%] w-[10%] bg-gradient-to-r from-black/25 via-[#e39a68]/25 to-black/40" />

          <div className="absolute inset-y-0 left-[26%] w-[9%] bg-gradient-to-r from-black/45 via-[#f0a879]/20 to-black/25" />

          <div className="absolute inset-y-0 left-[38%] w-[12%] bg-gradient-to-r from-black/25 via-[#d47749]/25 to-black/45" />

          <div className="absolute inset-y-0 left-[52%] w-[9%] bg-gradient-to-r from-black/45 via-[#efa374]/20 to-black/25" />

          <div className="absolute inset-y-0 left-[65%] w-[12%] bg-gradient-to-r from-black/25 via-[#d47749]/25 to-black/45" />

          <div className="absolute inset-y-0 left-[80%] w-[10%] bg-gradient-to-r from-black/45 via-[#efa374]/20 to-black/25" />

          {/* Soft fabric illumination */}
          <div className="absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-transparent via-[#f7c7a4]/10 to-transparent" />

          {/* Dark inner edge */}
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/60 via-black/20 to-transparent" />

          {/* Gold inner seam */}
          <div className="absolute inset-y-0 right-0 w-px bg-[#d4af37]/35" />
        </div>

        {/* ======================================================= */}
        {/* GATHERED INNER FABRIC                                    */}
        {/* ======================================================= */}

        <div className="absolute inset-y-0 -right-4 w-12">
          <div className="absolute inset-y-0 right-0 w-7 rounded-r-[50%] bg-gradient-to-r from-[#4d1a11] via-[#a84b27] to-[#542014] shadow-[8px_0_20px_rgba(0,0,0,0.45)]" />

          <div className="absolute inset-y-0 right-2 w-4 rounded-r-[50%] bg-gradient-to-r from-[#d77d4d] via-[#8b371e] to-[#48170e]" />

          <div className="absolute inset-y-0 right-4 w-2 rounded-r-full bg-[#e8a276]/20" />
        </div>
      </div>

      {/* ========================================================= */}
      {/* RIGHT CURTAIN                                              */}
      {/* ========================================================= */}

      <div
        className={`absolute inset-y-0 right-0 z-20 w-1/2 origin-right overflow-visible transition-transform duration-[1550ms] ${
          isOpening ? "scale-x-[0.27]" : "scale-x-100"
        }`}
        style={{
          transitionTimingFunction:
            "cubic-bezier(0.77, 0, 0.175, 1)",
        }}
      >
        {/* Fabric */}
        <div className="absolute inset-0 overflow-hidden bg-gradient-to-l from-[#5c2115] via-[#a84f2b] to-[#7b301b]">
          {/* Large fabric folds */}
          <div className="absolute inset-y-0 right-[2%] w-[9%] bg-gradient-to-l from-black/40 via-[#d47a4b]/20 to-black/25" />

          <div className="absolute inset-y-0 right-[13%] w-[10%] bg-gradient-to-l from-black/25 via-[#e39a68]/25 to-black/40" />

          <div className="absolute inset-y-0 right-[26%] w-[9%] bg-gradient-to-l from-black/45 via-[#f0a879]/20 to-black/25" />

          <div className="absolute inset-y-0 right-[38%] w-[12%] bg-gradient-to-l from-black/25 via-[#d47749]/25 to-black/45" />

          <div className="absolute inset-y-0 right-[52%] w-[9%] bg-gradient-to-l from-black/45 via-[#efa374]/20 to-black/25" />

          <div className="absolute inset-y-0 right-[65%] w-[12%] bg-gradient-to-l from-black/25 via-[#d47749]/25 to-black/45" />

          <div className="absolute inset-y-0 right-[80%] w-[10%] bg-gradient-to-l from-black/45 via-[#efa374]/20 to-black/25" />

          {/* Soft fabric illumination */}
          <div className="absolute inset-y-0 right-0 w-3/4 bg-gradient-to-l from-transparent via-[#f7c7a4]/10 to-transparent" />

          {/* Dark inner edge */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

          {/* Gold inner seam */}
          <div className="absolute inset-y-0 left-0 w-px bg-[#d4af37]/35" />
        </div>

        {/* ======================================================= */}
        {/* GATHERED INNER FABRIC                                    */}
        {/* ======================================================= */}

        <div className="absolute inset-y-0 -left-4 w-12">
          <div className="absolute inset-y-0 left-0 w-7 rounded-l-[50%] bg-gradient-to-l from-[#4d1a11] via-[#a84b27] to-[#542014] shadow-[-8px_0_20px_rgba(0,0,0,0.45)]" />

          <div className="absolute inset-y-0 left-2 w-4 rounded-l-[50%] bg-gradient-to-l from-[#d77d4d] via-[#8b371e] to-[#48170e]" />

          <div className="absolute inset-y-0 left-4 w-2 rounded-l-full bg-[#e8a276]/20" />
        </div>
      </div>

      {/* ========================================================= */}
      {/* GOLD CURTAIN TIEBACKS                                     */}
      {/* ========================================================= */}

      <div
        className={`pointer-events-none absolute left-[3%] top-1/2 z-40 -translate-y-1/2 transition-all duration-700 ${
          isOpening
            ? "translate-x-0 opacity-100"
            : "-translate-x-4 opacity-0"
        }`}
      >
        {/* Rope */}
        <div className="relative h-24 w-7">
          <div className="absolute left-1/2 top-0 h-16 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#f5d878] via-[#d4af37] to-[#8f6d18] shadow-[0_0_8px_rgba(212,175,55,0.4)]" />

          {/* Tassel */}
          <div className="absolute left-1/2 top-14 flex -translate-x-1/2 flex-col items-center">
            <div className="h-3 w-3 rounded-full border border-[#f5d878] bg-[#b88920]" />

            <div className="mt-[-1px] h-8 w-5 rounded-b-full bg-gradient-to-r from-[#8f6d18] via-[#f5d878] to-[#8f6d18]" />
          </div>
        </div>
      </div>

      <div
        className={`pointer-events-none absolute right-[3%] top-1/2 z-40 -translate-y-1/2 transition-all duration-700 ${
          isOpening
            ? "translate-x-0 opacity-100"
            : "translate-x-4 opacity-0"
        }`}
      >
        {/* Rope */}
        <div className="relative h-24 w-7">
          <div className="absolute left-1/2 top-0 h-16 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#f5d878] via-[#d4af37] to-[#8f6d18] shadow-[0_0_8px_rgba(212,175,55,0.4)]" />

          {/* Tassel */}
          <div className="absolute left-1/2 top-14 flex -translate-x-1/2 flex-col items-center">
            <div className="h-3 w-3 rounded-full border border-[#f5d878] bg-[#b88920]" />

            <div className="mt-[-1px] h-8 w-5 rounded-b-full bg-gradient-to-r from-[#8f6d18] via-[#f5d878] to-[#8f6d18]" />
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* CENTER INVITATION                                          */}
      {/* ========================================================= */}

      <div
        className={`absolute inset-0 z-30 flex items-center justify-center px-6 transition-all duration-500 ${
          isOpening
            ? "pointer-events-none scale-105 opacity-0"
            : "scale-100 opacity-100"
        }`}
      >
        <div className="flex w-full max-w-sm flex-col items-center text-center text-[#fff8f2]">
          {/* Decorative top */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d4af37]/70" />

            <span className="text-xl text-[#d4af37]">
              ✦
            </span>

            <span className="h-px w-10 bg-[#d4af37]/70" />
          </div>

          {/* Heading */}
          <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.45em] text-[#f4c7a1]">
            A Special Invitation
          </p>

          {/* Names */}
          <h1 className="font-serif text-5xl leading-none tracking-wide sm:text-6xl">
            {firstName}
          </h1>

          <span className="my-3 font-serif text-2xl text-[#d4af37]">
            ♥
          </span>

          <h1 className="font-serif text-5xl leading-none tracking-wide sm:text-6xl">
            {secondName}
          </h1>

          {/* Decorative divider */}
          <div className="my-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d4af37]/60" />

            <span className="text-sm text-[#d4af37]">
              ✦
            </span>

            <span className="h-px w-10 bg-[#d4af37]/60" />
          </div>

          <p className="mb-8 text-sm tracking-[0.2em] text-[#f9dfca]">
            ARE GETTING ENGAGED
          </p>

          {/* Open button */}
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className="group relative overflow-hidden rounded-full border border-[#d4af37]/80 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-[#fff8f2] transition-all duration-300 hover:border-[#d4af37] hover:bg-[#d4af37]/10 active:scale-95 disabled:cursor-default"
          >
            <span className="relative z-10">
              Open Invitation{" "}
              <span className="ml-1">♥</span>
            </span>

            {/* Button shine */}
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