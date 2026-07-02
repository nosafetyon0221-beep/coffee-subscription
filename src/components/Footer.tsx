"use client";

import { motion } from "framer-motion";
import { Globe, Share2, Play } from "lucide-react";

const links = {
  Company: ["About", "Blog", "Careers", "Press"],
  Coffee: ["Our Sourcing", "Roasting Process", "Origins Map", "Brew Guides"],
  Support: ["FAQ", "Shipping", "Returns", "Contact"],
};

const socials = [
  { icon: Globe, href: "#", label: "Instagram" },
  { icon: Share2, href: "#", label: "Twitter" },
  { icon: Play, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--espresso)]">
      {/* CTA banner */}
      <div className="border-b border-white/8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-16 text-center md:flex-row md:justify-between md:text-left"
        >
          <div>
            <h2
              className="text-3xl font-bold text-[var(--cream)] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ready for your first ritual?
            </h2>
            <p className="mt-2 text-sm text-[var(--cream)]/40">
              Free shipping · Cancel anytime · 30-day guarantee
            </p>
          </div>
          <motion.a
            href="https://example.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="shrink-0 rounded-full bg-[var(--amber)] px-8 py-4 text-sm font-semibold text-[var(--espresso)] hover:bg-[var(--gold)] transition-colors"
          >
            Start Your Subscription
          </motion.a>
        </motion.div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <span className="text-xl" aria-hidden>☕</span>
              <span
                className="text-lg font-bold text-[var(--gold)]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Roast & Ritual
              </span>
            </a>
            <p className="text-xs leading-relaxed text-[var(--cream)]/35 mb-6">
              Single-origin. Small-batch. Monthly delivery. Coffee as a practice,
              not just a habit.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15 }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[var(--cream)]/40 hover:text-[var(--gold)] hover:border-[var(--gold)]/30 transition-colors"
                >
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--cream)]/30">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-[var(--cream)]/50 hover:text-[var(--cream)] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[var(--cream)]/25">
            © {new Date().getFullYear()} Roast & Ritual LLC. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-[var(--cream)]/25 hover:text-[var(--cream)]/50 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
