"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { assetPath } from "@/lib/assetPath";

const story = [
  {
    year: "2019",
    title: "The Beginning",
    description:
      "Every beautiful story has a beginning. Ours started with two people who had no idea what was waiting ahead.",
    image: assetPath("/images/gallery/story-1.jpg"),
  },
  {
    year: "2021",
    title: "Growing Together",
    description:
      "From little moments to unforgettable memories, every day gave us another reason to choose each other.",
    image: assetPath("/images/gallery/story-2.jpg"),
  },
  {
    year: "2024",
    title: "Our Favorite Memories",
    description:
      "Adventures, laughter, countless conversations and memories that became a part of who we are.",
    image: assetPath("/images/gallery/story-3.jpg"),
  },
  {
    year: "2026",
    title: "Forever",
    description:
      "And then came the moment when forever started to feel a little more real.",
    image: assetPath("/images/gallery/story-4.JPG"),
  },
];

export default function OurStory() {
  return (
    <section className="relative overflow-hidden bg-[#fdf8f3] px-5 py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-40 h-64 w-64 rounded-full bg-[#ead5c5]/30 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-40 h-64 w-64 rounded-full bg-[#d8b08c]/20 blur-3xl" />

      <div className="relative mx-auto max-w-md">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.4em] text-[#9a6b4f]">
            A little piece of us
          </p>

          <h2 className="font-serif text-4xl text-[#3d2921]">
            Our Story
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#c9a58c]" />
            <span className="text-[#b77b57]">♥</span>
            <span className="h-px w-10 bg-[#c9a58c]" />
          </div>

          <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-[#795f52]">
            From a simple beginning to a beautiful forever.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-[#d8c0b1]" />

          <div className="space-y-16">
            {story.map((item, index) => (
              <motion.article
                key={item.year}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                }}
                className="relative pl-12"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#c9a58c] bg-[#fdf8f3]">
                  <div className="h-2 w-2 rounded-full bg-[#9a6b4f]" />
                </div>

                {/* Year */}
                <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-[#b77b57]">
                  {item.year}
                </p>

                {/* Title */}
                <h3 className="font-serif text-2xl text-[#3d2921]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-7 text-[#795f52]">
                  {item.description}
                </p>

                {/* Story image */}
                <div className="relative mt-6 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#f4c7a1] via-[#e7a06f] to-[#c96f3d] shadow-lg">
                  {/* <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 640px) 90vw, 500px"
                  /> */}
<Image
  src={item.image}
  alt={item.title}
  width={1200}
  height={900}
  className="h-auto w-full object-contain"
  sizes="(max-width: 640px) 90vw, 500px"
/>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Ending */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="text-3xl text-[#b77b57]">♥</div>

          <p className="mt-4 font-serif text-2xl text-[#3d2921]">
            And our next chapter begins...
          </p>

          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-[#9a6b4f]">
            Together, forever
          </p>
        </motion.div>
      </div>
    </section>
  );
}