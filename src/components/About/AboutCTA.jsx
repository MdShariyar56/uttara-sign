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

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "Let's Create Something",
    headingLine1: "Ready to Make",
    headingHighlight: "Your Brand Stand Out?",
    description:
      "Let's turn your ideas into impactful signage. Tell us about your project and let's create something meaningful for your business.",
    primaryCta: "Get a Quote",
    secondaryCta: "Contact Us",
    bottomNote: "Let's Talk About Your Next Project",
    brandTag: "UTTARA SIGN",
  },
  বাংলা: {
    eyebrow: "নতুন কিছু তৈরি করি",
    headingLine1: "আপনার ব্র্যান্ডকে করে তুলতে",
    headingHighlight: "সবচেয়ে আলাদা প্রস্তুত?",
    description:
      "আপনার ভাবনাকে রূপ দিই কার্যকর সাইনেজে। আপনার প্রজেক্টের কথা জানান এবং আপনার ব্যবসার জন্য অর্থবহ কিছু তৈরি করি।",
    primaryCta: "কোটেশন নিন",
    secondaryCta: "যোগাযোগ করুন",
    bottomNote: "আপনার পরবর্তী প্রজেক্ট নিয়ে কথা বলি",
    brandTag: "উত্তরা সাইন",
  },
};

export default function AboutCTA() {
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
    <section
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] bg-[#E63946] px-7 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border-[55px] border-white/[0.07]" />

          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[55px] border-white/[0.06]" />

          <div className="pointer-events-none absolute right-[25%] top-10 opacity-20">
            <Sparkles size={45} />
          </div>

          <div className="relative z-10 grid items-end gap-12 lg:grid-cols-[1fr_auto]">
            {/* Content */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-7 flex items-center gap-3"
              >
                <span className="h-[2px] w-9 bg-white/80" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-white/85">
                  {t.eyebrow}
                </span>
              </motion.div>

              <h2 className="text-3xl font-extrabold leading-[1.18] tracking-tight sm:text-4xl lg:text-5xl">
                {t.headingLine1}
                <span className="mt-1.5 block text-white/75">
                  {t.headingHighlight}
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
                {t.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Link
                href="/get-a-quote"
                className="group inline-flex min-w-[200px] items-center justify-between gap-5 rounded-full bg-white px-6 py-4 text-sm font-bold text-[#E63946] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span>{t.primaryCta}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E63946]/10 transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#E63946] group-hover:text-white">
                  <MoveUpRight size={17} />
                </span>
              </Link>

              <Link
                href="/contact"
                className="group inline-flex min-w-[200px] items-center justify-between gap-5 rounded-full border border-white/40 px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                <span>{t.secondaryCta}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </div>
          </div>

          {/* Bottom Label */}
          <div className="relative z-10 mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-7">
            <div className="flex items-center gap-3">
              <MessageCircle size={17} />
              <span className="text-xs font-semibold tracking-wide text-white/85">
                {t.bottomNote}
              </span>
            </div>

            <span className="text-xs font-semibold tracking-[0.15em] text-white/65">
              {t.brandTag}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}