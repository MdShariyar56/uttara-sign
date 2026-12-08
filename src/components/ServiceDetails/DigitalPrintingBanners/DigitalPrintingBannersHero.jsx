
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MoveUpRight,
  Printer,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "CREATIVE PRINTING & VISUAL BRANDING",
    heading: "Bring Your Brand to Life with Powerful Prints.",
    description:
      "From eye-catching banners to professional print graphics, create visual materials that help your brand communicate with confidence.",
    primaryButton: "Get a Free Quote",
    secondaryButton: "Explore Solutions",
    bottomLabel: "PRINT THAT MAKES YOUR BRAND VISIBLE",
    imageAlt: "Large format printing and creative graphic production",
  },

  "বাংলা": {
    badge: "ক্রিয়েটিভ প্রিন্টিং ও ভিজ্যুয়াল ব্র্যান্ডিং",
    heading: "আকর্ষণীয় প্রিন্টের মাধ্যমে ফুটিয়ে তুলুন আপনার ব্র্যান্ড।",
    description:
      "দৃষ্টিনন্দন ব্যানার থেকে পেশাদার প্রিন্ট গ্রাফিক্স—আপনার ব্র্যান্ডের বার্তা সুন্দরভাবে তুলে ধরতে তৈরি করুন মানসম্মত ভিজ্যুয়াল ম্যাটেরিয়াল।",
    primaryButton: "কোটেশন নিন",
    secondaryButton: "সার্ভিস দেখুন",
    bottomLabel: "প্রিন্টের মাধ্যমে দৃশ্যমান হোক আপনার ব্র্যান্ড",
    imageAlt: "বড় আকারের প্রিন্টিং ও গ্রাফিক ডিজাইন প্রোডাকশন",
  },
};

export default function DigitalPrintingBannersHero() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-10 lg:pb-24 lg:pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[9px] font-bold tracking-[0.15em] text-[var(--brand)] sm:text-[10px]">
              <Sparkles size={13} />
              {t.badge}
            </span>

            <h1 className="mt-7 max-w-2xl text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl xl:text-6xl">
              {t.heading}
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
              {t.description}
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20 sm:text-sm"
              >
                {t.primaryButton}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#digital-printing-details"
                className="group inline-flex items-center gap-3 rounded-full border border-[var(--border)] px-6 py-3.5 text-xs font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)] sm:text-sm"
              >
                {t.secondaryButton}

                <MoveUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            {/* Bottom Label */}
            <div className="mt-12 flex items-center gap-3 border-t border-[var(--border)] pt-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)]">
                <Printer size={19} />
              </div>

              <span className="text-[9px] font-bold tracking-[0.13em] text-[var(--muted)] sm:text-[10px]">
                {t.bottomLabel}
              </span>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[var(--brand)]/20 sm:-right-7 sm:-top-7" />

            <div className="relative h-[360px] overflow-hidden rounded-[2rem] bg-[var(--surface)] sm:h-[470px] lg:h-[540px]">
              <img
                src="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?auto=format&fit=crop&w=1500&q=90"
                alt={t.imageAlt}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            </div>

            {/* Floating Label */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-white/15 bg-[#1D1D1D] p-4 shadow-2xl sm:left-7 sm:right-auto sm:min-w-[250px] sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E63946]/15 text-[#E63946]">
                  <Printer size={22} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    {language === "বাংলা"
                      ? "ক্রিয়েটিভ প্রিন্টিং"
                      : "Creative Printing"}
                  </p>

                  <p className="mt-1 text-[10px] text-white/55">
                    {language === "বাংলা"
                      ? "ভিজ্যুয়াল ব্র্যান্ডিং সলিউশন"
                      : "Visual Branding Solutions"}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
