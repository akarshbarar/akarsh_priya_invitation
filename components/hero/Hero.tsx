"use client";

import Image from "next/image";

import Countdown from "./Countdown";
import { eventDetails } from "@/lib/event";
import { assetPath } from "@/lib/assetPath";
import { useEffect, useState } from "react";

import {
  invitationConfig,
  type InvitationView,
} from "@/config/invitation";

import { getInvitationView } from "@/lib/getInvitationView";

export default function Hero() {

  const [view, setView] = useState<InvitationView>("guest");

useEffect(() => {
  setView(getInvitationView());
}, []);

const heroImage = invitationConfig[view].heroImage;
const firstName =
  view === "bride"
    ? eventDetails.couple.bride
    : eventDetails.couple.groom;

const secondName =
  view === "bride"
    ? eventDetails.couple.groom
    : eventDetails.couple.bride;
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#fdf8f3] px-5 py-12 text-center">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#ead5c5]/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#d8b08c]/30 blur-3xl" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        {/* Introduction */}
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#9a6b4f]">
          With love in our hearts
        </p>

        {/* Names */}
        <h1 className="font-serif text-5xl leading-tight text-[#3d2921] sm:text-6xl">
          {firstName}
          <span className="mx-2 text-[#b77b57]">&</span>
          {secondName}
        </h1>

        {/* Ornament */}
        <div className="my-5 flex items-center gap-3">
          <span className="h-px w-12 bg-[#c9a58c]" />

          <span className="text-lg text-[#b77b57]">♥</span>

          <span className="h-px w-12 bg-[#c9a58c]" />
        </div>

        {/* Couple photo */}
        <div className="relative mb-7 aspect-[4/5] w-full max-w-[310px] overflow-hidden rounded-[10rem] border-[6px] border-white shadow-[0_20px_60px_rgba(75,45,30,0.18)]">
<Image
  src={assetPath(heroImage)}
  alt="Akarsh and Priya"
  fill
  priority
  className="object-cover"
  sizes="(max-width: 640px) 80vw, 310px"
/>
          {/* Soft overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10" />
        </div>

        {/* Engagement announcement */}
        <p className="text-xs uppercase tracking-[0.3em] text-[#9a6b4f]">
          We&apos;re getting engaged
        </p>

        <p className="mt-3 font-serif text-2xl text-[#3d2921]">
          {new Date(eventDetails.event.date).toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
})}
        </p>

        {/* Countdown */}
        <div className="mt-7 w-full">
          <Countdown />
        </div>

        {/* RSVP */}
        <button
          type="button"
          className="mt-8 rounded-full bg-[#8f5841] px-9 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-white shadow-lg shadow-[#8f5841]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#754632] active:scale-95"
        >
          RSVP <span className="ml-1">♥</span>
        </button>

        {/* Scroll indicator */}
        <div className="mt-12 flex flex-col items-center gap-2 text-[#9a6b4f]">
          <span className="text-[9px] uppercase tracking-[0.35em]">
            Scroll to explore
          </span>

          <span className="animate-bounce text-lg">↓</span>
        </div>
      </div>
    </section>
  );
}