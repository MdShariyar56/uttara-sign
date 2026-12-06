"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "About Us",
    eyebrow: "Who We Are",
    headingLine1: "We Turn Ideas Into",
    headingHighlight: "Powerful Signs.",
    description:
      "We create impactful signage solutions that help businesses stand out, communicate their identity, and make lasting impressions.",
    primaryCta: "Let's Work Together",
    secondaryCta: "Explore Projects",
    scrollLabel: "Discover Our Story",
    imageEyebrow: "Creativity Meets Craftsmanship",
    imageHeading: "Making Every Brand Visible.",
    imageAlt: "Uttara Sign signage craftsmanship",
  },
  বাংলা: {
    breadcrumbHome: "হোম",
    breadcrumbCurrent: "আমাদের সম্পর্কে",
    eyebrow: "আমরা কারা",
    headingLine1: "আমরা ভাবনাকে রূপ দিই",
    headingHighlight: "শক্তিশালী সাইনেজে।",
    description:
      "আমরা এমন কার্যকর সাইনেজ সলিউশন তৈরি করি যা ব্যবসাকে আলাদাভাবে তুলে ধরে, ব্র্যান্ড পরিচয় স্পষ্ট করে এবং দীর্ঘস্থায়ী ছাপ রাখে।",
    primaryCta: "একসাথে কাজ করি",
    secondaryCta: "প্রজেক্ট দেখুন",
    scrollLabel: "আমাদের গল্প জানুন",
    imageEyebrow: "সৃজনশীলতা ও কারুশিল্পের মেলবন্ধন",
    imageHeading: "প্রতিটি ব্র্যান্ডকে দৃশ্যমান করে তোলা।",
    imageAlt: "উত্তরা সাইনের সাইনেজ কারুশিল্প",
  },
};

export default function AboutHero() {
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
      className="relative isolate overflow-hidden"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-[#E63946]/[0.07] blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-[#E63946]/[0.04] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-28 lg:pt-40">
        {/* Breadcrumb */}
        <motion.div
          key={`breadcrumb-${lang}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-2 text-xs font-medium sm:text-sm"
          style={{ color: "var(--muted)" }}
        >
          <Link href="/" className="transition-colors hover:text-[#E63946]">
            {t.breadcrumbHome}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#E63946]">
            {t.breadcrumbCurrent}
          </span>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <motion.div
            key={`left-${lang}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E63946]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            <h1 className="max-w-xl text-3xl font-extrabold leading-[1.22] tracking-tight sm:text-4xl lg:text-5xl xl:text-[52px]">
              {t.headingLine1}
              <span className="mt-1.5 block text-[#E63946]">
                {t.headingHighlight}
              </span>
            </h1>

            <p
              className="mt-6 max-w-lg text-sm leading-7 sm:text-base sm:leading-8"
              style={{ color: "var(--muted)" }}
            >
              {t.description}
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#E63946] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#cc2f3b] hover:shadow-lg hover:shadow-[#E63946]/20"
              >
                {t.primaryCta}
                <MoveUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 rounded-full border px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:border-[#E63946] hover:text-[#E63946]"
                style={{ borderColor: "var(--border)" }}
              >
                {t.secondaryCta}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Bottom Label */}
            <div
              className="mt-12 flex items-center gap-3.5 border-t pt-6"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E63946]/10 text-[#E63946]">
                <ArrowDown size={16} />
              </div>
              <span
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--muted)" }}
              >
                {t.scrollLabel}
              </span>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            key={`right-${lang}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-3xl">
              <img
                src="https://imglink.cc/cdn/Bya9fUH0Wq.jpg"
                alt={t.imageAlt}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                  {t.imageEyebrow}
                </p>
                <h2 className="mt-1.5 text-xl font-bold leading-snug text-white sm:text-2xl">
                  {t.imageHeading}
                </h2>
              </div>
            </div>

            {/* Floating Accent */}
            <div className="pointer-events-none absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-3xl border-2 border-[#E63946]/30" />

            <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full border-[10px] border-[#E63946]/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}