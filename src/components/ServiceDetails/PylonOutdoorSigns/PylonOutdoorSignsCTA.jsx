
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MoveUpRight,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "LET'S BUILD SOMETHING VISIBLE",
    heading: "Ready to Make Your Brand Stand Tall?",
    description:
      "Let's discuss your outdoor signage requirements and explore a design that gives your business a distinctive presence.",
    primaryButton: "Get a Free Quote",
    secondaryButton: "Explore Our Services",
    note: "Have a project in mind? Let's talk.",
  },

  "বাংলা": {
    badge: "চলুন দৃশ্যমান কিছু তৈরি করি",
    heading: "আপনার ব্র্যান্ডকে আলাদা করে তুলতে প্রস্তুত?",
    description:
      "আপনার আউটডোর সাইনেজের প্রয়োজনীয়তা নিয়ে আলোচনা করি এবং এমন একটি ডিজাইন খুঁজে বের করি, যা আপনার ব্যবসাকে দেবে স্বতন্ত্র পরিচিতি।",
    primaryButton: "ফ্রি কোটেশন নিন",
    secondaryButton: "আমাদের সার্ভিস দেখুন",
    note: "মনে কোনো প্রজেক্ট আছে? চলুন কথা বলি।",
  },
};

export default function PylonOutdoorSignsCTA() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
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
    <section className="relative overflow-hidden bg-[var(--background)] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[28px] bg-[#1D1D1D] px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-10 -top-16 h-60 w-60 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-white/[0.06]" />

          <div className="pointer-events-none absolute right-16 top-12 hidden h-40 w-40 items-center justify-center rounded-full border border-white/[0.08] lg:flex">
            <div className="h-24 w-24 rounded-full border border-[#E63946]/40" />
          </div>

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            {/* Text Content */}
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#E63946]" />

                <span className="text-[10px] font-bold tracking-[0.2em] text-[#E63946] sm:text-[11px]">
                  {t.badge}
                </span>
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.heading}
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-[15px]">
                {t.description}
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#cf2937] hover:shadow-lg hover:shadow-red-500/20 sm:text-sm"
                >
                  {t.primaryButton}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#1D1D1D] sm:text-sm"
                >
                  {t.secondaryButton}
                  <MoveUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>

              {/* Bottom Note */}
              <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6">
                <MessageCircle size={17} className="text-[#E63946]" />

                <p className="text-xs text-white/50 sm:text-sm">
                  {t.note}
                </p>
              </div>
            </div>

            {/* Animated Visual */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative mx-auto flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56 lg:mr-5 lg:h-64 lg:w-64"
            >
              <div className="absolute inset-0 rounded-full border border-white/10" />

              <div className="absolute inset-5 rounded-full border border-[#E63946]/30" />

              <div className="absolute inset-10 rounded-full bg-[#E63946]/10 blur-2xl" />

              <div className="relative flex h-28 w-28 items-center justify-center rounded-[30px] border border-white/10 bg-white/[0.06] shadow-2xl backdrop-blur-xl sm:h-32 sm:w-32">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E63946] shadow-lg shadow-red-500/20 sm:h-24 sm:w-24">
                  <Sparkles
                    size={42}
                    strokeWidth={1.4}
                    className="text-white"
                  />
                </div>
              </div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0"
              >
                <div className="absolute right-5 top-7 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#292929] text-[#E63946] shadow-xl">
                  <ArrowUpRight size={19} />
                </div>
              </motion.div>

              <div className="absolute bottom-5 left-5 h-3 w-3 rounded-full bg-[#E63946] shadow-[0_0_20px_#E63946]" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
