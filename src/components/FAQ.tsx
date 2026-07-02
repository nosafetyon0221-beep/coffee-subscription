"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "When will my first shipment arrive?",
    a: "Orders placed before 2 PM EST ship same-day on weekdays. You'll receive tracking info within minutes of your order being confirmed. Most customers get their first bag within 2–3 business days.",
  },
  {
    q: "Can I choose my grind size?",
    a: "Yes — every order lets you specify whole bean, espresso, drip, French press, or AeroPress. You can update your grind preference any time from your account dashboard before your next roast cycle.",
  },
  {
    q: "How does the bean selection work?",
    a: "Our sourcing team rotates origins monthly based on harvest cycles, so you always get peak-season beans. Ritualist and Connoisseur subscribers get early access to choose between curated options; Essentialists receive our head roaster's monthly selection.",
  },
  {
    q: "Can I pause or skip a month?",
    a: "Absolutely. Log in, head to your subscription settings, and choose to skip your next shipment or pause for up to 3 months. No questions asked, no fees.",
  },
  {
    q: "What if I don't love my coffee?",
    a: "We back every order with a 30-day satisfaction guarantee. If your beans don't delight you, email us and we'll either re-roast a replacement or issue a full refund — whichever you prefer.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently we ship across the US and Canada. International shipping (UK, EU, Australia) is in beta — join our waitlist and we'll notify you when your country goes live.",
  },
];

function FAQItem({ q, a, i, inView }: { q: string; a: string; i: number; inView: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
      className="border-b border-[var(--espresso)]/8 last:border-0"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-[var(--espresso)]">{q}</span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--espresso)]/15 bg-[var(--mist)]"
        >
          <Plus size={13} className="text-[var(--amber)]" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-[var(--charcoal)]/60">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="bg-[var(--cream)] py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div ref={ref} className="mb-14 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--amber)]"
          >
            Got questions?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-[var(--espresso)] sm:text-5xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Frequently asked
          </motion.h2>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} i={i} inView={inView} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 text-center text-sm text-[var(--charcoal)]/40"
        >
          Still have questions?{" "}
          <a href="mailto:hello@roastandritual.com" className="text-[var(--amber)] hover:underline">
            hello@roastandritual.com
          </a>
        </motion.p>
      </div>
    </section>
  );
}
