
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "WE'D LOVE TO HEAR FROM YOU",
    headingLine1: "Let's Start a",
    headingHighlight: "Conversation.",
    description:
      "Have a question, an idea, or a signage project in mind? Our team is ready to listen, understand your needs, and help you find the right solution.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore Contact Info",
    sideLabel: "LET'S TALK",
    bottomNote: "GOOD IDEAS BEGIN WITH A CONVERSATION",
  },
  বাংলা: {
    badge: "আপনার কথা শুনতে আমরা আগ্রহী",
    headingLine1: "চলুন শুরু করি",
    headingHighlight: "একটি নতুন আলোচনা।",
    description:
      "আপনার কোনো প্রশ্ন, আইডিয়া কিংবা সাইনেজ প্রজেক্টের পরিকল্পনা আছে? আপনার প্রয়োজন বুঝে সঠিক সমাধান খুঁজে দিতে আমাদের টিম প্রস্তুত।",
    primaryCta: "যোগাযোগ করুন",
    secondaryCta: "যোগাযোগের তথ্য দেখুন",
    sideLabel: "কথা বলুন",
    bottomNote: "ভালো আইডিয়ার শুরু হয় একটি আলোচনা থেকে",
  },
};

export default function ContactHero() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (savedLang === "EN" || savedLang === "বাংলা") {
      setLang(savedLang);
    }

    const handleLangChange = (event) => {
      const nextLang = event?.detail;

      if (nextLang === "EN" || nextLang === "বাংলা") {
        setLang(nextLang);
      }
    };

    const handleStorageChange = (event) => {
      if (
        event.key === LANGUAGE_STORAGE_KEY &&
        (event.newValue === "EN" || event.newValue === "বাংলা")
      ) {
        setLang(event.newValue);
      }
    };

    window.addEventListener("uttara-language-change", handleLangChange);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("uttara-language-change", handleLangChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const t = content[lang] || content.EN;

  return (
    <section className="relative overflow-hidden bg-[var(--background)] px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:px-10 lg:pb-28 lg:pt-44">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#E63946]/[0.07] blur-[100px]" />

      <div className="mx-auto max-w-7xl">
        <div className="relative grid items-center gap-14 lg:grid-cols-[1fr_0.75fr] lg:gap-20">
          {/* Main Content */}
          <div className="relative z-10">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
                <Sparkles size={14} className="text-[#E63946]" />

                <span className="text-[10px] font-bold tracking-[0.16em] text-[var(--muted)] sm:text-xs">
                  {t.badge}
                </span>
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-7xl">
                {t.headingLine1}

                <span className="mt-2 block text-[#E63946]">
                  {t.headingHighlight}
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base sm:leading-9">
                {t.description}
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#contact-form"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d72e3b] hover:shadow-xl hover:shadow-red-500/20"
                >
                  {t.primaryCta}

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="#contact-information"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 py-4 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[#E63946] hover:text-[#E63946]"
                >
                  <MessageCircle size={17} />

                  {t.secondaryCta}

                  <ArrowDown
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-y-1"
                  />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center"
          >
            <div className="absolute inset-5 rounded-full border border-[var(--border)]" />

            <div className="absolute inset-12 rounded-full border border-dashed border-[#E63946]/30" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-transparent border-t-[#E63946]/60"
            />

            <div className="relative flex h-52 w-52 flex-col items-center justify-center rounded-full bg-[#1D1D1D] shadow-2xl shadow-black/10 sm:h-60 sm:w-60">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E63946] text-white shadow-lg shadow-red-500/20">
                <MessageCircle size={32} strokeWidth={1.5} />
              </div>

              <span className="text-xs font-bold tracking-[0.2em] text-white/50">
                UTTARA SIGN
              </span>

              <span className="mt-2 text-lg font-bold text-white">
                {t.sideLabel}
              </span>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-3 top-14 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 shadow-xl sm:right-0"
            >
              <Sparkles size={22} className="text-[#E63946]" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-14 left-0 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 shadow-xl"
            >
              <ArrowUpRight size={22} className="text-[#E63946]" />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <div className="mt-20 border-t border-[var(--border)] pt-6">
          <p className="text-center text-[10px] font-semibold tracking-[0.18em] text-[var(--muted)] sm:text-xs">
            {t.bottomNote}
          </p>
        </div>
      </div>
    </section>
  );
}
