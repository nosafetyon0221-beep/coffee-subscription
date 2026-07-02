"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "I've tried every subscription out there. Roast & Ritual is the only one that actually ships fresh — you can smell the difference the moment you open the bag.",
    author: "Sarah K.",
    role: "Home barista · Portland, OR",
    rating: 5,
    avatar: "SK",
  },
  {
    quote:
      "The Ethiopian Yirgacheffe they sent last month was transcendent. Bright, floral, and nothing like anything I've had from my local roaster.",
    author: "Marcus T.",
    role: "Coffee enthusiast · Austin, TX",
    rating: 5,
    avatar: "MT",
  },
  {
    quote:
      "Cancel anytime, no BS, and the beans keep getting better every month. My morning routine has completely transformed.",
    author: "Priya S.",
    role: "Subscriber since 2022 · NYC",
    rating: 5,
    avatar: "PS",
  },
  {
    quote:
      "As someone who spent years working in specialty coffee, this is the subscription I'd actually recommend. Sourcing is legit, roasts are dialed in.",
    author: "James R.",
    role: "Former barista champion",
    rating: 5,
    avatar: "JR",
  },
];

const logos = [
  "Food & Wine",
  "NYT Cooking",
  "Bon Appétit",
  "Eater",
  "The Guardian",
];

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="story" className="bg-[var(--mist)] py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        {/* Press logos */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <p className="mb-8 text-xs font-semibold uppercase tracking-widest text-[var(--charcoal)]/40">
            As featured in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {logos.map((logo, i) => (
              <motion.span
                key={logo}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                className="text-sm font-semibold text-[var(--charcoal)]/30 hover:text-[var(--amber)] transition-colors cursor-default"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {logo}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Section header */}
        <div className="mb-12 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--amber)]"
          >
            Customer love
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-4xl font-bold text-[var(--espresso)] sm:text-5xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            12,000 mornings transformed
          </motion.h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.12 }}
              whileHover={{ y: -4 }}
              className="flex flex-col rounded-3xl bg-white p-6 shadow-sm hover:shadow-lg hover:shadow-[var(--espresso)]/6 transition-shadow"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={13} className="fill-[var(--gold)] text-[var(--gold)]" />
                ))}
              </div>

              {/* Quote */}
              <p className="flex-1 text-sm leading-relaxed text-[var(--charcoal)]/70 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--espresso)] text-xs font-bold text-[var(--gold)]">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--espresso)]">{t.author}</p>
                  <p className="text-xs text-[var(--charcoal)]/40">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Aggregate rating */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex flex-col items-center gap-2"
        >
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} className="fill-[var(--gold)] text-[var(--gold)]" />
            ))}
          </div>
          <p className="text-sm text-[var(--charcoal)]/50">
            <strong className="text-[var(--charcoal)]">4.9 / 5</strong> from 2,400+ reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}
