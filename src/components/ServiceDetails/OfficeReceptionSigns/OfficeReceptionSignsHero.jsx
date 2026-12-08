
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MoveUpRight,
  Layers3,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "OFFICE & RECEPTION SIGNS",
    heading: "Create a Workplace That Reflects Your Brand.",
    description:
      "Make every first impression count with thoughtfully designed office and reception signage that brings your brand identity into your workspace.",
    primary: "Request a Quote",
    secondary: "Explore Solutions",
    visualLabel: "PROFESSIONAL WORKSPACE",
    visualTag: "DESIGNED AROUND YOUR BRAND",
  },

  "বাংলা": {
    badge: "অফিস ও রিসেপশন সাইন",
    heading: "আপনার ব্র্যান্ডের পরিচয় ফুটে উঠুক কর্মস্থলে।",
    description:
      "আকর্ষণীয় অফিস ও রিসেপশন সাইনেজের মাধ্যমে আপনার কর্মস্থলে তৈরি করুন পেশাদার পরিবেশ এবং সুন্দর প্রথম অভিজ্ঞতা।",
    primary: "কোটেশন নিন",
    secondary: "বিস্তারিত দেখুন",
    visualLabel: "প্রফেশনাল ওয়ার্কস্পেস",
    visualTag: "আপনার ব্র্যান্ডের পরিচয়ে সাজানো",
  },
};

export default function OfficeReceptionSignsHero() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener(
      "uttara-language-change",
      updateLanguage
    );

    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        updateLanguage
      );

      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[language];

  return (
    <section className="overflow-hidden bg-[var(--background)] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10 lg:pb-24 lg:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--brand)]/20 bg-[var(--brand)]/5 px-4 py-2">
            <Sparkles
              size={14}
              className="text-[var(--brand)]"
            />

            <span className="text-[10px] font-semibold tracking-[0.15em] text-[var(--brand)] sm:text-[11px]">
              {t.badge}
            </span>
          </div>

          <h1 className="max-w-2xl text-3xl font-bold leading-[1.3] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl xl:text-6xl">
            {t.heading}
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
            >
              {t.primary}
              <ArrowUpRight size={17} />
            </Link>

            <a
              href="#office-reception-details"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] px-7 py-3.5 text-xs font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)] sm:text-sm"
            >
              {t.secondary}
              <MoveUpRight size={16} />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4 border-t border-[var(--border)] pt-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)]">
              <Layers3 size={21} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[var(--foreground)]">
                {t.visualLabel}
              </p>

              <p className="mt-1 text-xs text-[var(--muted)]">
                {t.visualTag}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[var(--brand)]/10 blur-3xl" />

          <div className="group relative h-[360px] overflow-hidden rounded-3xl bg-[var(--surface)] sm:h-[440px] lg:h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=90"
              alt={t.visualLabel}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              fetchPriority="high"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.18em] text-white/70">
                  UTTARA SIGN
                </span>

                <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                  {t.visualLabel}
                </h2>

                <p className="mt-1 text-xs text-white/70 sm:text-sm">
                  {t.visualTag}
                </p>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[var(--brand)]">
                <ArrowUpRight size={21} />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-4 -z-10 h-28 w-28 rounded-3xl border border-[var(--brand)]/20 sm:-left-6" />
        </motion.div>

      </div>
    </section>
  );
}
