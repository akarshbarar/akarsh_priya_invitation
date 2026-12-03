"use client";

import { motion } from "motion/react";
import { eventDetails } from "@/lib/event";
import { useEffect, useState } from "react";
import { InvitationView } from "@/config/invitation";
import { getInvitationView } from "@/lib/getInvitationView";
export default function ClosingSection() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const [view, setView] = useState<InvitationView>("guest");
  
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fff8f2] via-[#f4c7a1]/30 to-[#c96f3d] px-5 pb-10 pt-24">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-[#f4c7a1]/40 blur-3xl" />

      <div className="relative mx-auto max-w-md text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          {/* Decorative symbol */}
          <div className="text-4xl text-[#a84f27]">❦</div>

          <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.4em] text-[#a84f27]">
            Our next chapter
          </p>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#3d2921]">
            And so,
            <br />
            our story continues...
          </h2>

          <div className="mx-auto my-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#a84f27]/40" />
            <span className="text-[#a84f27]">♥</span>
            <span className="h-px w-10 bg-[#a84f27]/40" />
          </div>

          <p className="font-serif text-3xl text-[#3d2921]">
            {firstName}
            <span className="mx-2 text-[#a84f27]">♥</span>
            {secondName}
          </p>

          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#795f52]">
            {new Date(eventDetails.event.date).toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
})}
          </p>
        </motion.div>

        {/* Back to top */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          type="button"
          onClick={scrollToTop}
          className="mt-14 rounded-full border border-[#a84f27]/40 bg-[#fff8f2]/50 px-6 py-3 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8f421f] backdrop-blur-sm transition-all hover:bg-[#fff8f2]/80 active:scale-95"
        >
          Back to the beginning ↑
        </motion.button>

        <div className="mt-16 border-t border-white/30 pt-6">
          <p className="text-[9px] uppercase tracking-[0.3em] text-[#fff8f2]/80">
            Made with love
          </p>

          <p className="mt-2 font-serif text-sm text-[#fff8f2]/90">
            {firstName} & {secondName}
          </p>
        </div>
      </div>
    </section>
  );
}