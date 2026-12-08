
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Layers3,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "3D & CHANNEL LETTER SIGNS",
    heading: "Make Your Brand Stand Out in Every Dimension.",
    description:
      "Give your business a distinctive presence with custom 3D channel letter signage. Explore designs that bring depth, character and visibility to your brand.",
    primaryButton: "Request a Quote",
    secondaryButton: "Explore Details",
    visualLabel: "CUSTOM SIGNAGE",
    visualTitle: "Designed to Make an Impression.",
    visualDescription: "Depth. Detail. Brand Identity.",
    bottomLabel: "EXPLORE THE SERVICE",
  },

  বাংলা: {
    eyebrow: "3D ও চ্যানেল লেটার সাইন",
    heading: "আপনার ব্র্যান্ডকে দিন ত্রিমাত্রিক পরিচিতি।",
    description:
      "কাস্টম 3D চ্যানেল লেটার সাইনের মাধ্যমে আপনার ব্যবসার পরিচিতিকে আরও আকর্ষণীয় করে তুলুন। ডিজাইন, গভীরতা এবং ভিজ্যুয়াল উপস্থিতির সমন্বয়ে তৈরি করুন স্বতন্ত্র ব্র্যান্ড পরিচিতি।",
    primaryButton: "কোটেশন নিন",
    secondaryButton: "বিস্তারিত দেখুন",
    visualLabel: "কাস্টম সাইনেজ",
    visualTitle: "দৃষ্টিনন্দন ডিজাইনের নতুন অভিজ্ঞতা।",
    visualDescription: "গভীরতা। নিখুঁততা। ব্র্যান্ড পরিচিতি।",
    bottomLabel: "সার্ভিস সম্পর্কে জানুন",
  },
};

export default function ChannelLetterHero() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLang(savedLang === "বাংলা" ? "বাংলা" : "EN");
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

  const t = content[lang] || content.EN;

  return (
    <section className="relative overflow-hidden bg-[var(--background)] pt-28 sm:pt-32 lg:pt-36">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-[var(--brand)] opacity-[0.05] blur-[110px]" />

      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* Left Content */}
          <motion.div
            key={`content-${lang}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Eyebrow */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--brand)]" />

              <span className="text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
                {t.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              {t.heading}
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              {t.description}
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/get-a-quote"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--brand)]/20"
              >
                {t.primaryButton}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#service-details"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 py-4 text-sm font-bold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                {t.secondaryButton}

                <ArrowDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>

            </div>

            {/* Bottom Information */}
            <div className="mt-12 flex items-center gap-4 border-t border-[var(--border)] pt-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--brand)]">
                <Layers3 size={21} />
              </div>

              <div>
                <p className="text-xs font-bold tracking-wider text-[var(--foreground)]">
                  {t.bottomLabel}
                </p>

                <p className="mt-1 text-xs text-[var(--muted)]">
                  Uttara Sign · Custom Signage Solutions
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="relative min-h-[400px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] sm:min-h-[500px]">

              {/* Service Image */}
              <Image
                src="https://www.signsatelier.com/wp-content/uploads/2024/02/frontlit-storefront-sign.webp"
                alt="3D illuminated channel letter signage"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

              {/* Top Label */}
              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[10px] font-bold tracking-[0.15em] text-white backdrop-blur-md">
                <Sparkles size={13} />
                {t.visualLabel}
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">

                <span className="mb-3 block text-xs font-bold tracking-[0.18em] text-[#ff6873]">
                  UTTARA SIGN
                </span>

                <h2 className="max-w-sm text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {t.visualTitle}
                </h2>

                <p className="mt-3 text-sm text-white/70">
                  {t.visualDescription}
                </p>
              </div>
            </div>

            {/* Floating Detail Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 shadow-xl sm:-left-6 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
                  <Layers3 size={22} />
                </div>

                <div>
                  <p className="text-xs font-bold text-[var(--foreground)]">
                    3D SIGNAGE
                  </p>

                  <p className="mt-1 text-[10px] text-[var(--muted)]">
                    Custom Design Concept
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
