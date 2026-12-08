
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "PREMIUM ACRYLIC SIGNAGE",
    headingLine1: "Give Your Brand",
    headingHighlight: "A Clear Identity.",
    description:
      "Create a refined and professional impression with custom acrylic signage. Explore elegant signage solutions designed to bring your brand identity into focus.",
    primaryCta: "Get a Free Quote",
    secondaryCta: "Explore Solutions",
    imageLabel: "MODERN ACRYLIC SIGNAGE",
    scrollText: "SCROLL TO EXPLORE",
  },

  বাংলা: {
    badge: "প্রিমিয়াম অ্যাক্রিলিক সাইনেজ",
    headingLine1: "আপনার ব্র্যান্ডকে দিন",
    headingHighlight: "একটি স্বতন্ত্র পরিচয়।",
    description:
      "কাস্টম অ্যাক্রিলিক সাইনেজের মাধ্যমে আপনার ব্র্যান্ডের জন্য তৈরি করুন মার্জিত ও পেশাদার পরিচিতি। আপনার প্রতিষ্ঠানের জন্য খুঁজে নিন আকর্ষণীয় সাইনেজ সমাধান।",
    primaryCta: "ফ্রি কোটেশন নিন",
    secondaryCta: "সমাধানগুলো দেখুন",
    imageLabel: "মডার্ন অ্যাক্রিলিক সাইনেজ",
    scrollText: "আরও দেখতে স্ক্রল করুন",
  },
};

export default function AcrylicSignageHero() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <div className="relative z-10">

            {/* Badge */}
            <motion.div
              key={`badge-${lang}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2"
            >
              <Sparkles size={13} className="text-[var(--brand)]" />

              <span className="text-[10px] font-semibold tracking-[0.15em] text-[var(--foreground)] sm:text-[11px]">
                {t.badge}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              key={`heading-${lang}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl xl:text-6xl"
            >
              {t.headingLine1}

              <span className="mt-2 block text-[var(--brand)]">
                {t.headingHighlight}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              key={`description-${lang}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8"
            >
              {t.description}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-500/20 sm:text-sm"
              >
                {t.primaryCta}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="#acrylic-signage-details"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 py-3.5 text-xs font-semibold text-[var(--foreground)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)] hover:text-[var(--brand)] sm:text-sm"
              >
                {t.secondaryCta}

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

            {/* Scroll Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-14 flex items-center gap-4"
            >
              <div className="h-px w-12 bg-[var(--brand)]" />

              <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--muted)]">
                {t.scrollText}
              </span>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full border border-[var(--brand)]/20 sm:-right-8 sm:-top-8 sm:h-52 sm:w-52" />

            <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-full border border-[var(--border)] sm:-bottom-8 sm:-left-8 sm:h-48 sm:w-48" />

            <div className="relative aspect-[4/4.2] overflow-hidden rounded-3xl bg-[var(--surface)] sm:aspect-[5/4.5]">
              <Image
                src="https://i.etsystatic.com/50245590/r/il/6cfc8e/8536447122/il_794xN.8536447122_7pz7.jpg"
                alt="Modern custom acrylic signage"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
                  {t.imageLabel}
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
