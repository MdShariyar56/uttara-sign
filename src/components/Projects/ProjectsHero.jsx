"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Projects",
    eyebrow: "OUR SELECTED WORK",
    headingLine1: "Ideas Made Visible.",
    headingHighlight: "Brands Made Memorable.",
    description:
      "Explore a collection of signage concepts and creative solutions designed to bring brands, spaces and ideas into focus.",
    exploreProjects: "Explore Projects",
    imageAlt: "Modern architectural signage showcase",
    imageEyebrow: "DESIGN · CREATIVITY · CRAFT",
    imageHeadingLine1: "Every Project Has",
    imageHeadingHighlight: "Its Own Story.",
    scrollAria: "Scroll to project gallery",
    bottomLeft: "A CLOSER LOOK AT OUR CREATIVE WORK",
    bottomRight: "EXPLORE THE COLLECTION",
  },
  বাংলা: {
    breadcrumbHome: "হোম",
    breadcrumbCurrent: "প্রজেক্ট",
    eyebrow: "আমাদের নির্বাচিত কাজ",
    headingLine1: "ভাবনাগুলো দৃশ্যমান হোক।",
    headingHighlight: "ব্র্যান্ডগুলো স্মরণীয় হোক।",
    description:
      "ব্র্যান্ড, কর্মক্ষেত্র এবং আইডিয়াকে স্পষ্টভাবে তুলে ধরতে তৈরি আমাদের সাইনেজ কনসেপ্ট ও সৃজনশীল সলিউশনগুলো ঘুরে দেখুন।",
    exploreProjects: "প্রজেক্টগুলো দেখুন",
    imageAlt: "আধুনিক আর্কিটেকচারাল সাইনেজ প্রদর্শনী",
    imageEyebrow: "ডিজাইন · সৃজনশীলতা · কারুশিল্প",
    imageHeadingLine1: "প্রতিটি প্রজেক্টের রয়েছে",
    imageHeadingHighlight: "নিজস্ব গল্প।",
    scrollAria: "প্রজেক্ট গ্যালারিতে স্ক্রল করুন",
    bottomLeft: "আমাদের সৃজনশীল কাজের কাছ থেকে এক ঝলক",
    bottomRight: "কালেকশন ঘুরে দেখুন",
  },
};

export default function ProjectsHero() {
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
    <section className="relative overflow-hidden bg-[var(--background)] pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <motion.div
          key={`breadcrumb-${lang}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center gap-2 text-xs text-[var(--muted)] sm:mb-14 sm:text-sm"
        >
          <Link
            href="/"
            className="transition-colors hover:text-[var(--brand)]"
          >
            {t.breadcrumbHome}
          </Link>

          <span>/</span>

          <span className="font-semibold text-[var(--foreground)]">
            {t.breadcrumbCurrent}
          </span>
        </motion.div>

        {/* Hero Heading */}
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_340px] lg:gap-12">
          <motion.div
            key={`heading-${lang}`}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[var(--brand)]">
              <span className="h-px w-8 bg-[var(--brand)]" />
              {t.eyebrow}
            </span>

            <h1 className="max-w-3xl text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl xl:text-[52px]">
              {t.headingLine1}
              <span className="mt-1.5 block text-[var(--brand)]">
                {t.headingHighlight}
              </span>
            </h1>
          </motion.div>

          <motion.div
            key={`side-${lang}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="pb-2"
          >
            <p className="text-sm leading-7 text-[var(--muted)] sm:text-base">
              {t.description}
            </p>

            <Link
              href="#project-gallery"
              className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
            >
              <span>{t.exploreProjects}</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-all hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white">
                <MoveUpRight size={17} />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          key={`image-${lang}`}
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative mt-14 overflow-hidden rounded-2xl sm:mt-20"
        >
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/8] lg:aspect-[16/7]">
            <Image
              src="https://imglink.cc/cdn/RCiemUxUFJ.jpg"
              alt={t.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />

            <div className="absolute bottom-7 left-6 max-w-lg sm:bottom-12 sm:left-12 lg:bottom-16 lg:left-16">
              <span className="text-[11px] font-bold tracking-[0.18em] text-white/75 sm:text-xs">
                {t.imageEyebrow}
              </span>

              <h2 className="mt-2.5 text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">
                {t.imageHeadingLine1}
                <span className="mt-1 block text-[#E63946]">
                  {t.imageHeadingHighlight}
                </span>
              </h2>
            </div>

            {/* Scroll Indicator */}
            <Link
              href="#project-gallery"
              aria-label={t.scrollAria}
              className="absolute bottom-7 right-6 hidden h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all hover:border-[#E63946] hover:bg-[#E63946] sm:flex lg:bottom-12 lg:right-12"
            >
              <ArrowDown size={20} />
            </Link>
          </div>
        </motion.div>

        {/* Bottom Info */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-center"
        >
          <p className="text-xs font-medium tracking-wide text-[var(--muted)]">
            {t.bottomLeft}
          </p>

          <span className="flex items-center gap-2 text-xs font-semibold text-[var(--foreground)]">
            {t.bottomRight}
            <ArrowUpRight size={14} className="text-[var(--brand)]" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}