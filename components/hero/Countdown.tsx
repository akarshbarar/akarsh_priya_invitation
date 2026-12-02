"use client";

import { eventDetails } from "@/lib/event";
import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const ENGAGEMENT_DATE = new Date(
  `${eventDetails.event.date}T${eventDetails.event.time}:00+05:30`
).getTime();

function calculateTimeLeft(): TimeLeft {
  const difference = ENGAGEMENT_DATE - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function TimeUnit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-1 flex-col items-center">
      <span className="text-2xl font-medium tabular-nums text-[#3d2921]">
        {String(value).padStart(2, "0")}
      </span>

      <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#8b6a5a]">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    // Calculate only on the client after hydration.
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className="mx-auto flex w-full max-w-sm items-center rounded-2xl border border-[#eadbd0] bg-white/70 px-3 py-4 shadow-sm backdrop-blur-sm">
        <TimeUnit value={0} label="Days" />
        <span className="text-[#c9a58c]">:</span>
        <TimeUnit value={0} label="Hours" />
        <span className="text-[#c9a58c]">:</span>
        <TimeUnit value={0} label="Minutes" />
        <span className="text-[#c9a58c]">:</span>
        <TimeUnit value={0} label="Seconds" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-sm items-center rounded-2xl border border-[#eadbd0] bg-white/70 px-3 py-4 shadow-sm backdrop-blur-sm">
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="text-[#c9a58c]">:</span>
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-[#c9a58c]">:</span>
      <TimeUnit value={timeLeft.minutes} label="Minutes" />
      <span className="text-[#c9a58c]">:</span>
      <TimeUnit value={timeLeft.seconds} label="Seconds" />
    </div>
  );
}