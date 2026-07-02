"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Essentialist",
    price: { monthly: 22, annual: 18 },
    description: "One exceptional origin, delivered monthly.",
    beans: "250g (8.8oz)",
    features: [
      "1 single-origin selection/month",
      "Whole bean or ground",
      "Tasting notes & origin card",
      "Free shipping",
      "Pause or cancel anytime",
    ],
    cta: "Get Started",
    popular: false,
    accent: "border-[var(--espresso)]/10",
  },
  {
    name: "Ritualist",
    price: { monthly: 38, annual: 32 },
    description: "Two origins, curated contrast — our most loved plan.",
    beans: "2 × 250g (1.1lb)",
    features: [
      "2 single-origin selections/month",
      "Curated for flavour contrast",
      "Whole bean or ground",
      "Detailed tasting notes",
      "Free priority shipping",
      "Members-only early access",
      "Pause or cancel anytime",
    ],
    cta: "Start Free Trial",
    popular: true,
    accent: "border-[var(--amber)]",
  },
  {
    name: "Connoisseur",
    price: { monthly: 68, annual: 58 },
    description: "Rare microlots and competition-grade beans.",
    beans: "3 × 250g (1.65lb)",
    features: [
      "3 curated microlot selections",
      "Competition & auction lots",
      "Video call with our head roaster",
      "Exclusive processing methods",
      "Free overnight shipping",
      "Private community access",
      "Annual farm visit invite",
    ],
    cta: "Go Connoisseur",
    popular: false,
    accent: "border-[var(--espresso)]/10",
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="bg-[var(--parchment)] py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div ref={ref} className="mb-14 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--amber)]"
          >
            Simple pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-[var(--espresso)] sm:text-5xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Your perfect cup, your price
          </motion.h2>

          {/* Billing toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-[var(--espresso)]/10 bg-white p-1 shadow-sm"
          >
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                !annual
                  ? "bg-[var(--espresso)] text-[var(--cream)] shadow-sm"
                  : "text-[var(--charcoal)]/60 hover:text-[var(--charcoal)]"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                annual
                  ? "bg-[var(--espresso)] text-[var(--cream)] shadow-sm"
                  : "text-[var(--charcoal)]/60 hover:text-[var(--charcoal)]"
              }`}
            >
              Annual
              <span className="rounded-full bg-[var(--amber)] px-2 py-0.5 text-[10px] font-bold text-[var(--espresso)]">
                −15%
              </span>
            </button>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2 + i * 0.12,
              }}
              className={`relative flex flex-col rounded-3xl border-2 bg-white p-8 shadow-sm ${
                plan.popular
                  ? "border-[var(--amber)] shadow-xl shadow-[var(--amber)]/15 lg:scale-[1.03]"
                  : "border-[var(--espresso)]/8 hover:border-[var(--espresso)]/20 hover:shadow-md transition-all"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--amber)] px-4 py-1.5 text-xs font-bold text-[var(--espresso)]">
                    <Sparkles size={11} />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className="mb-1 text-xl font-bold text-[var(--espresso)]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {plan.name}
                </h3>
                <p className="text-sm text-[var(--charcoal)]/50">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-2 flex items-end gap-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={annual ? "annual" : "monthly"}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="text-5xl font-bold text-[var(--espresso)]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    ${annual ? plan.price.annual : plan.price.monthly}
                  </motion.span>
                </AnimatePresence>
                <span className="mb-2 text-sm text-[var(--charcoal)]/40">/mo</span>
              </div>
              <p className="mb-6 text-xs text-[var(--charcoal)]/40">
                {plan.beans} · {annual ? "billed annually" : "billed monthly"}
              </p>

              {/* CTA */}
              <motion.a
                href="https://example.com"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`mb-8 block rounded-full py-3.5 text-center text-sm font-semibold transition-colors ${
                  plan.popular
                    ? "bg-[var(--amber)] text-[var(--espresso)] hover:bg-[var(--gold)]"
                    : "bg-[var(--espresso)] text-[var(--cream)] hover:bg-[var(--roast)]"
                }`}
              >
                {plan.cta}
              </motion.a>

              {/* Features */}
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--amber)]/15">
                      <Check size={10} className="text-[var(--amber)]" strokeWidth={3} />
                    </div>
                    <span className="text-sm text-[var(--charcoal)]/65">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Guarantee strip */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 text-center text-sm text-[var(--charcoal)]/40"
        >
          30-day money-back guarantee · No lock-in · Cancel anytime in one click
        </motion.p>
      </div>
    </section>
  );
}
