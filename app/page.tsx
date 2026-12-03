
"use client";

import { useEffect, useState } from "react";

import BackgroundMusic from "@/components/music/BackgroundMusic";
import EventDetails from "@/components/event/EventDetails";
import Hero from "@/components/hero/Hero";
import InvitationCurtain from "@/components/invitation/InvitationCurtain";
import OurStory from "@/components/story/OurStory";
import RSVP from "@/components/rsvp/RSVP";
import ClosingSection from "@/components/ui/ClosingSection";

import {
  invitationConfig,
  type InvitationView,
} from "@/config/invitation";

import { getInvitationView } from "@/lib/getInvitationView";

export default function Home() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [view, setView] = useState<InvitationView>("guest");

  useEffect(() => {
    setView(getInvitationView());
  }, []);

  const sections = invitationConfig[view].sections;

  return (
    <main className="relative bg-[#fff8f2]">
      {/* ========================================================= */}
      {/* MAIN WEBSITE                                               */}
      {/* ========================================================= */}

      {sections.music && <BackgroundMusic />}

      <div>
        <Hero />

        {sections.story && <OurStory />}

        {sections.venue && <EventDetails />}

        {sections.rsvp && <RSVP />}

        {sections.guestbook && (
          <div>
            {/* GuestBook will be enabled here later */}
          </div>
        )}

        {sections.closing && <ClosingSection />}
      </div>

      {/* ========================================================= */}
      {/* CURTAIN                                                   */}
      {/* ========================================================= */}

      <InvitationCurtain
        onOpen={() => setIsInvitationOpen(true)}
      />

      {/* ========================================================= */}
      {/* OPEN CURTAIN SIDE EFFECT                                  */}
      {/* ========================================================= */}

      <div
        className={`pointer-events-none fixed inset-0 z-[49] transition-opacity duration-700 ${
          isInvitationOpen ? "opacity-100" : "opacity-0"
        }`}
      />
    </main>
  );
}