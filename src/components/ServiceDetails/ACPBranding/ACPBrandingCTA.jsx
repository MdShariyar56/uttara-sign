
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

const content = {
  EN: {
    badge: "LET'S BUILD SOMETHING REMARKABLE",
    heading: "Give Your Space a Modern ACP Identity.",
    description:
      "Planning a new storefront, commercial facade or interior branding project? Let's discuss your ideas and explore the right ACP solution for your space.",
    primary: "Get a Free Quote",
    secondary: "Explore Our Services",
    note: "Have a project in mind? We would love to hear about it.",
    bottom: "LET'S CREATE SOMETHING THAT STANDS OUT",
  },

  বাংলা: {
    badge: "চলুন তৈরি করি অসাধারণ কিছু",
    heading: "আপনার স্পেসকে দিন আধুনিক ACP পরিচয়।",
    description:
      "নতুন শপফ্রন্ট, কমার্শিয়াল ফ্যাসাড অথবা ইন্টেরিয়র ব্র্যান্ডিংয়ের পরিকল্পনা করছেন? আপনার আইডিয়া নিয়ে কথা বলুন এবং উপযুক্ত ACP Solution খুঁজে নিন।",
    primary: "ফ্রি কোটেশন নিন",
    secondary: "আমাদের সার্ভিস দেখুন",
    note: "আপনার কোনো প্রজেক্টের পরিকল্পনা আছে? আমাদের সঙ্গে শেয়ার করুন।",
    bottom: "চলুন তৈরি করি দৃষ্টিনন্দন কিছু",
  },
};

export default function ACPBrandingCTA() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const saved = localStorage.getItem("uttara-language");
      setLanguage(saved === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[language];

  return (
    <section className="bg-[var(--background)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#1D1D1D] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">

          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-[320px] w-[320px] rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -right-4 -top-12 h-[220px] w-[220px] rounded-full border border-white/[0.09]" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-[#E63946]/20 blur-[100px]" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_0.65fr]">

            {/* Content */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2"
              >
                <Sparkles size={14} className="text-[#E63946]" />

                <span className="text-[10px] font-semibold tracking-[0.15em] text-white/80 sm:text-[11px]">
                  {t.badge}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="max-w-xl text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                {t.heading}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-[15px] sm:leading-8"
              >
                {t.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#1D1D1D] sm:text-sm"
                >
                  {t.primary}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#1D1D1D] sm:text-sm"
                >
                  {t.secondary}

                  <MoveUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </motion.div>
            </div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative hidden items-center justify-center lg:flex"
            >
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/10">
                <div className="absolute inset-5 rounded-full border border-white/10" />

                <div className="absolute inset-10 rounded-full border border-[#E63946]/30" />

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border border-dashed border-white/20"
                />

                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#E63946] shadow-2xl shadow-red-500/20 xl:h-32 xl:w-32">
                <MessageCircle
                  size={48}
                  strokeWidth={1.3}
                  className="text-white"
                />
              </div>

                <div className="absolute right-5 top-8 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white">
                  <ArrowUpRight size={18} />
                </div>

                <div className="absolute bottom-7 left-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#E63946]">
                  <MessageCircle size={17} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Note */}
          <div className="relative z-10 mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <p className="text-xs leading-6 text-white/50 sm:text-sm">
              {t.note}
            </p>

            <p className="text-[10px] font-semibold tracking-[0.16em] text-white/40 sm:text-[11px]">
              {t.bottom}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
