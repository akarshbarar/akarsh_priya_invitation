"use client";

import { useState } from "react";

import BackgroundMusic from "@/components/music/BackgroundMusic";
import EventDetails from "@/components/event/EventDetails";
import Hero from "@/components/hero/Hero";
import InvitationCurtain from "@/components/invitation/InvitationCurtain";
import OurStory from "@/components/story/OurStory";
import RSVP from "@/components/rsvp/RSVP";
import ClosingSection from "@/components/ui/ClosingSection";

export default function Home() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);

  return (
    <main className="bg-[#fff8f2]">
      {!isInvitationOpen && (
        <InvitationCurtain onOpen={() => setIsInvitationOpen(true)} />
      )}

      <BackgroundMusic />

      <div>
        <Hero />

        <OurStory />

        <EventDetails />

        <RSVP />
        <ClosingSection />
      </div>
    </main>
  );
}