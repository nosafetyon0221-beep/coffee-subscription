"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown } from "lucide-react";

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--espresso)]"
    >
      {/* Radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 60%, rgba(196,123,43,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Grain texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative rings */}
      <motion.div
        aria-hidden
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-[var(--amber)]/10"
      />
      <motion.div
        aria-hidden
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: "easeOut", delay: 0.1 }}
        className="absolute -top-16 -right-16 w-[350px] h-[350px] rounded-full border border-[var(--amber)]/10"
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        {/* Eyebrow */}
        <motion.div
          custom={0}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--amber)]/30 bg-[var(--amber)]/10 px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)] animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
            Single-Origin · Small-Batch · Monthly Delivery
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="mb-6 text-5xl font-bold leading-[1.08] tracking-tight text-[var(--cream)] sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Coffee Roasted
          <br />
          <span className="text-[var(--gold)]">for the Ritual</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          custom={2}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-[var(--cream)]/60 sm:text-xl"
        >
          Every month, two exceptional single-origin beans — roasted days before
          they reach your door. No filler. No compromise. Just great coffee.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-2 rounded-full bg-[var(--amber)] px-8 py-4 text-base font-semibold text-[var(--espresso)] shadow-lg shadow-[var(--amber)]/30 transition-colors hover:bg-[var(--gold)]"
          >
            Choose Your Roast
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </motion.a>
          <motion.a
            href="#features"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--cream)]/20 px-8 py-4 text-base font-medium text-[var(--cream)]/80 hover:border-[var(--cream)]/40 hover:text-[var(--cream)] transition-all"
          >
            How It Works
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          custom={4}
          variants={FADE_UP}
          initial="hidden"
          animate="show"
          className="mt-16 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          {[
            { value: "12K+", label: "Happy subscribers" },
            { value: "48h", label: "Roast-to-ship time" },
            { value: "30+", label: "Origins sourced" },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-5 text-center">
              <div
                className="text-2xl font-bold text-[var(--gold)] sm:text-3xl"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-[var(--cream)]/50 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-[var(--cream)]/30">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="h-6 w-[1px] bg-gradient-to-b from-[var(--amber)]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
