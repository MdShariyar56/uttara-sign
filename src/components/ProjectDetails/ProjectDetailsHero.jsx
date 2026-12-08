
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  MoveUpRight,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";
const FALLBACK_IMAGE = "/images/services/services-hero.jpg";

const content = {
  EN: {
    back: "Back to Projects",
    badge: "PROJECT SHOWCASE",
    category: "PROJECT CATEGORY",
    overview: "A closer look at our creative work.",
    quote: "Start Your Project",
    explore: "EXPLORE OUR WORK",
  },
  বাংলা: {
    back: "প্রজেক্টসমূহে ফিরে যান",
    badge: "প্রজেক্ট প্রদর্শনী",
    category: "প্রজেক্ট ক্যাটাগরি",
    overview: "আমাদের সৃজনশীল কাজের বিস্তারিত দেখুন।",
    quote: "আপনার প্রজেক্ট শুরু করুন",
    explore: "আমাদের কাজ দেখুন",
  },
};

export default function ProjectDetailsHero({ project }) {
  const [lang, setLang] = useState("EN");
  const [imageSrc, setImageSrc] = useState(
    project?.image || FALLBACK_IMAGE
  );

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

  useEffect(() => {
    setImageSrc(project?.image || FALLBACK_IMAGE);
  }, [project?.image]);

  const t = content[lang];
  const title = project?.title?.[lang] || project?.title?.EN;
  const description =
    project?.description?.[lang] ||
    project?.description?.EN;

  return (
    <section className="relative overflow-hidden bg-[var(--background)] pb-14 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[var(--brand)]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-9"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--brand)]"
          >
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
            {t.back}
          </Link>
        </motion.div>

        {/* Hero Content */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--brand)]/20 bg-[var(--brand)]/5 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-[var(--brand)] sm:text-xs">
              <Sparkles size={14} />
              {t.badge}
            </span>

            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
              {t.category}
            </p>

            <p className="mb-4 text-sm font-semibold text-[var(--brand)]">
              {project?.category}
            </p>

            <h1 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {title}
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {description}
            </p>

            <p className="mt-3 text-xs leading-6 text-[var(--muted)]">
              {t.overview}
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#E63946]/20 sm:text-sm"
              >
                {t.quote}
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-xs font-bold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] sm:text-sm"
              >
                {t.explore}
                <MoveUpRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[2rem] border border-[var(--border)]" />

            <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[var(--surface)] shadow-2xl shadow-black/10">
              <Image
                src={imageSrc}
                alt={title || "Project showcase"}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                onError={() => {
                  if (imageSrc !== FALLBACK_IMAGE) {
                    setImageSrc(FALLBACK_IMAGE);
                  }
                }}
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] text-white/70">
                    UTTARA SIGN
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                    {t.explore}
                  </p>
                </div>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>

            {/* Floating Accent */}
            <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 shadow-xl sm:block">
              <p className="text-[10px] font-bold tracking-widest text-[var(--muted)]">
                UTTARA SIGN
              </p>

              <p className="mt-1 text-xs font-bold text-[var(--foreground)]">
                Creative Signage Solutions
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
