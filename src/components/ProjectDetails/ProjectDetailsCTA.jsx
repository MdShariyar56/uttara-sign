
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MoveRight,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "HAVE A PROJECT IN MIND?",
    heading: "Let's Create Something",
    highlight: "Remarkable.",
    description:
      "Looking for signage that makes your business stand out? Let's discuss your ideas and explore the right solution for your space.",
    quote: "Start Your Project",
    projects: "Explore All Projects",
    note: "Thoughtful design. Quality execution. Meaningful impact.",
  },

  বাংলা: {
    eyebrow: "আপনার কি কোনো প্রজেক্টের পরিকল্পনা আছে?",
    heading: "চলুন তৈরি করি",
    highlight: "অসাধারণ কিছু।",
    description:
      "আপনার ব্যবসার পরিচিতিকে আরও আকর্ষণীয় করতে সাইনেজ খুঁজছেন? আপনার পরিকল্পনা নিয়ে আলোচনা করি এবং উপযুক্ত সমাধান খুঁজে বের করি।",
    quote: "প্রজেক্ট শুরু করুন",
    projects: "সব প্রজেক্ট দেখুন",
    note: "চিন্তাশীল ডিজাইন। মানসম্মত কাজ। অর্থবহ প্রভাব।",
  },
};

export default function ProjectDetailsCTA() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLang(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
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

  const t = content[lang];

  return (
    <section className="bg-[var(--background)] px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#1D1D1D] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
      >
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#E63946]/20 blur-[90px]" />

        <div className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-[#E63946]/10 blur-[90px]" />

        <div className="pointer-events-none absolute right-10 top-10 hidden h-28 w-28 rounded-full border border-white/10 sm:block" />

        <div className="pointer-events-none absolute right-16 top-16 hidden h-16 w-16 rounded-full border border-white/10 sm:block" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">

          {/* Eyebrow */}
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-white/80 sm:text-[11px]">
            <Sparkles size={14} className="text-[#E63946]" />
            {t.eyebrow}
          </span>

          {/* Heading */}
          <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.heading}
            <span className="mt-1 block text-[#E63946]">
              {t.highlight}
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/65 sm:text-[15px]">
            {t.description}
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <Link
              href="/get-a-quote"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#cf2938] hover:shadow-[0_12px_35px_rgba(230,57,70,0.25)] sm:w-auto sm:text-sm"
            >
              {t.quote}

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/projects"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/10 sm:w-auto sm:text-sm"
            >
              {t.projects}

              <MoveRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Bottom Note */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-white/20" />

            <p className="text-[10px] font-medium tracking-wide text-white/45 sm:text-xs">
              {t.note}
            </p>

            <span className="h-px w-8 bg-white/20" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
