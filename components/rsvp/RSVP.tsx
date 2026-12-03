"use client";

import { motion } from "motion/react";
import { getInvitationView } from "@/lib/getInvitationView";
import { useEffect, useState } from "react";
import {
  invitationConfig,
  type InvitationView,
} from "@/config/invitation";
import { eventDetails } from "@/lib/event";
export default function RSVP() {
  const [view, setView] = useState<InvitationView>("guest");

  useEffect(() => {
    setView(getInvitationView());
  }, []);

  const showBrideFamily = view === "bride" || view === "guest";
  const showGroomFamily = view === "groom" || view === "guest";

useEffect(() => {
  setView(getInvitationView());
}, []);


const firstName =
  view === "bride"
    ? eventDetails.couple.bride
    : eventDetails.couple.groom;

const secondName =
  view === "bride"
    ? eventDetails.couple.groom
    : eventDetails.couple.bride;

  return (
    <section className="relative overflow-hidden bg-[#fff8f2] px-5 py-24">
      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#f4c7a1]/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-[#e7a06f]/20 blur-3xl" />

      <div className="relative mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Decorative top */}
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#d4a17f]" />
            <span className="text-xl text-[#c96f3d]">✦</span>
            <span className="h-px w-12 bg-[#d4a17f]" />
          </div>

          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#a84f27]">
            A Celebration of Love
          </p>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#3d2921]">
            Your Presence
            <br />
            Means Everything
          </h2>

          {/* Main invitation card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative mt-10 overflow-hidden rounded-[2rem] border border-[#e7c4ae] bg-white px-7 py-10 shadow-[0_20px_60px_rgba(130,70,35,0.10)]"
          >
            {/* Decorative corners */}
            <div className="pointer-events-none absolute left-4 top-4 h-10 w-10 rounded-tl-2xl border-l border-t border-[#d4af37]/60" />
            <div className="pointer-events-none absolute right-4 top-4 h-10 w-10 rounded-tr-2xl border-r border-t border-[#d4af37]/60" />
            <div className="pointer-events-none absolute bottom-4 left-4 h-10 w-10 rounded-bl-2xl border-b border-l border-[#d4af37]/60" />
            <div className="pointer-events-none absolute bottom-4 right-4 h-10 w-10 rounded-br-2xl border-b border-r border-[#d4af37]/60" />

            <div className="relative">
              <p className="font-serif text-lg leading-8 text-[#795f52]">
                As we begin this beautiful new chapter together,
                <br />
                we would be honoured to have
                <br />
                <span className="text-[#a84f27]">
                  your love and blessings
                </span>
                <br />
                with us.
              </p>

              <div className="my-8 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#e1c5b2]" />
                <span className="text-[#c96f3d]">♥</span>
                <span className="h-px w-10 bg-[#e1c5b2]" />
              </div>

              <p className="text-sm leading-7 text-[#795f52]">
                The
              </p>


              {/* Groom family */}
              {showGroomFamily && (
                <p className="font-serif text-2xl text-[#3d2921]">
                  {eventDetails.families.groom}
                </p>
              )}
              {/* Separator only when both families are visible */}
              {showBrideFamily && showGroomFamily && (
                <p className="my-2 text-sm text-[#b77b57]">&</p>
              )}

                            {/* Bride family */}
              {showBrideFamily && (
                <p className="mt-2 font-serif text-2xl text-[#3d2921]">
                  {eventDetails.families.bride}
                </p>
              )};

              <p className="mt-6 text-sm leading-7 text-[#795f52]">
                look forward to celebrating
                <br />
                this joyous occasion with you.
              </p>

              <div className="mt-8">
                <p className="font-serif text-xl italic text-[#a84f27]">
                  With love,
                </p>

                <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#9a6b4f]">
                  {firstName} & {secondName}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom decoration */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-10"
          >
            <div className="text-3xl text-[#c96f3d]">❦</div>

            <p className="mt-4 font-serif text-lg text-[#795f52]">
              Let&apos;s make memories together.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}