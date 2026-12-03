
"use client";

import { motion } from "motion/react";

import { eventDetails } from "@/lib/event";

export default function EventDetails() {
  const eventDate = new Date(eventDetails.event.date);
  const openDirections = () => {
  const { venue } = eventDetails;

  const destination = encodeURIComponent(
    `${venue.name}, ${venue.city}, ${venue.state}, ${venue.country}`,
  );

  const isAppleDevice =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (isAppleDevice) {
    window.location.href = `https://maps.apple.com/?q=${destination}`;
    return;
  }

  window.open(
    `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
    "_blank",
    "noopener,noreferrer",
  );
};

const addToCalendar = () => {
  const { event, venue, couple } = eventDetails;

  const startDate = `${event.date.replaceAll("-", "")}T170000`;
  const endDate = `${event.date.replaceAll("-", "")}T210000`;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Akarsh & Priya//Engagement Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.date}-akarsh-priya-engagement@invitation`,
    `DTSTAMP:${new Date()
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z")}`,
    `DTSTART;TZID=Asia/Kolkata:${startDate}`,
    `DTEND;TZID=Asia/Kolkata:${endDate}`,
    `SUMMARY:${couple.groom} & ${couple.bride} - Engagement`,
    `LOCATION:${venue.name}, ${venue.city}, ${venue.state}, ${venue.country}`,
    `DESCRIPTION:Engagement celebration of ${couple.groom} & ${couple.bride}.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], {
    type: "text/calendar;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "Akarsh-Priya-Engagement.ics";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
  return (
    <section className="relative overflow-hidden bg-[#fff8f2] px-5 py-20">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#f4c7a1]/30 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-[#e7a06f]/20 blur-3xl" />

      <div className="relative mx-auto max-w-md">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.4em] text-[#a84f27]">
            Save the date
          </p>

          <h2 className="font-serif text-4xl text-[#3d2921]">
            The Engagement
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#d4a17f]" />

            <span className="text-[#c96f3d]">✦</span>

            <span className="h-px w-10 bg-[#d4a17f]" />
          </div>
        </motion.div>

        {/* Event card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-[2rem] border border-[#e7c4ae] bg-white shadow-[0_20px_60px_rgba(130,70,35,0.12)]"
        >
          {/* Date header */}
          <div className="bg-gradient-to-br from-[#c96f3d] to-[#a84f27] px-6 py-10 text-center text-white">
            <p className="text-xs uppercase tracking-[0.4em] text-[#f9dfca]">
               {eventDate.toLocaleDateString("en-IN", {
    weekday: "long",
  })}
            </p>

            <p className="mt-2 font-serif text-7xl leading-none">
                {eventDate.getDate()}

            </p>

            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-[#f9dfca]">
              {eventDate.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  })}
            </p>
          </div>

          {/* Details */}
          <div className="divide-y divide-[#f0ddd0]">
            {/* Time */}
            <div className="flex items-center gap-4 px-6 py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fdf0e7] text-lg">
                🕐
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#a84f27]">
                  Time
                </p>

                <p className="mt-1 text-sm font-medium text-[#3d2921]">
                  {eventDetails.event.timeLabel}
                </p>
              </div>
            </div>

            {/* Venue */}
            <div className="flex items-center gap-4 px-6 py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fdf0e7] text-lg">
                📍
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#a84f27]">
                  Venue
                </p>

                <p className="mt-1 text-sm font-medium text-[#3d2921]">
                  {eventDetails.venue.name}
                </p>

                <p className="mt-1 text-xs text-[#795f52]">
                 {eventDetails.venue.city}, {eventDetails.venue.state}
                </p>
              </div>
            </div>

            {/* Dress code */}
            <div className="flex items-center gap-4 px-6 py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fdf0e7] text-lg">
                👗
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#a84f27]">
                  Dress Code
                </p>

                <p className="mt-1 text-sm font-medium text-[#3d2921]">
                  {eventDetails.dressCode}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 bg-[#fffaf6] p-5">
         <button
  type="button"
  onClick={addToCalendar}
  className="rounded-full border border-[#c96f3d] px-4 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#a84f27] transition-colors hover:bg-[#fdf0e7] active:scale-95"
>
  Add to Calendar
</button>

            <button
  type="button"
  onClick={openDirections}
  className="rounded-full bg-[#a84f27] px-4 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#8f421f] active:scale-95"
>
  Directions
</button>
          </div>
        </motion.div>

        {/* Closing message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-10 max-w-xs text-center font-serif text-xl leading-8 text-[#795f52]"
        >
          We would love to celebrate this beautiful beginning with you.
        </motion.p>
      </div>
    </section>
  );
}
