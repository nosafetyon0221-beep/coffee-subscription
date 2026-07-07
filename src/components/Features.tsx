"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Leaf, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Ethically Sourced",
    description:
      "We work directly with small-holder farms across Ethiopia, Colombia, and Guatemala — paying fair premiums above C-price to ensure farmers thrive.",
    detail: "Direct-trade partnerships",
    color: "from-emerald-900/40 to-emerald-900/10",
    accent: "#4ade80",
  },
  {
    icon: Zap,
    title: "Roasted to Order",
    description:
      "Your beans are roasted within 48 hours of your ship date. No warehouse sitting. No stale shelf coffee. Peak flavor, guaranteed.",
    detail: "48-hour roast-to-ship",
    color: "from-amber-900/40 to-amber-900/10",
    accent: "var(--gold)",
  },
  {
    icon: Leaf,
    title: "Zero-Waste Packaging",
    description:
      "Compostable bags, soy-based inks, recycled cardboard. Every shipment is carbon-offset through verified reforestation programs.",
    detail: "100% compostable",
    color: "from-teal-900/40 to-teal-900/10",
    accent: "#5eead4",
  },
];

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.15,
    },
  }),
};

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" className="bg-[var(--parchment)] py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div ref={ref} className="mb-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--amber)]"
          >
            Why Roast & Ritual
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-[var(--espresso)] sm:text-5xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Coffee that means something
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-xl text-base text-[var(--charcoal)]/60 leading-relaxed"
          >
            We obsess over every step so your morning cup is extraordinary — from
            the farmer's hands to your kitchen.
          </motion.p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={CARD_VARIANTS}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative overflow-hidden rounded-3xl border border-[var(--espresso)]/8 bg-white p-8 shadow-sm hover:shadow-xl hover:shadow-[var(--espresso)]/8 transition-shadow"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--espresso)]/8"
                >
                  <f.icon size={22} style={{ color: f.accent }} />
                </motion.div>

                {/* Detail badge */}
                <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--mist)] px-3 py-1">
                  <span className="h-1 w-1 rounded-full" style={{ background: f.accent }} />
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--charcoal)]/60">
                    {f.detail}
                  </span>
                </div>

                <h3
                  className="mb-3 text-xl font-bold text-[var(--espresso)]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--charcoal)]/60">
                  {f.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How it works strip */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 rounded-3xl bg-[var(--espresso)] p-8 md:p-12"
        >
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
            How it works
          </p>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { step: "01", title: "Pick a Plan", desc: "Choose your grind, roast level, and cadence." },
              { step: "02", title: "We Source & Roast", desc: "Beans are selected and roasted fresh for your order." },
              { step: "03", title: "Ships in 48h", desc: "Packed in compostable bags and shipped to your door." },
              { step: "04", title: "Brew & Enjoy", desc: "Open, brew, and taste the difference freshness makes." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                className="text-center"
              >
                <div
                  className="mx-auto mb-3 text-4xl font-bold text-[var(--amber)]/30"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.step}
                </div>
                <h4 className="mb-2 text-sm font-semibold text-[var(--cream)]">
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed text-[var(--cream)]/40">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
