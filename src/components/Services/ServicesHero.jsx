"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Services",
    eyebrow: "What We Do",
    headingLine1: "Signage Solutions",
    headingHighlight: "Made to Stand Out.",
    description:
      "From eye-catching storefront signs to custom branding solutions, we create signage that helps your business get noticed and remembered.",
    highlights: [
      "Custom Signage",
      "Creative Design",
      "Professional Installation",
    ],
    primaryCta: "Request a Quote",
    secondaryCta: "Explore Services",
    imageAlt: "Modern commercial signage solution",
    imageEyebrow: "Design · Production · Installation",
    imageHeading: "Your Vision. Our Craftsmanship.",
    badgeTitle: "Our Focus",
    badgeSubtitle: "Quality & Creativity",
    bottomLabel: "Explore Our Solutions",
    bottomCount: "01 / 06",
  },
  বাংলা: {
    breadcrumbHome: "হোম",
    breadcrumbCurrent: "সেবাসমূহ",
    eyebrow: "আমাদের কার্যক্রম",
    headingLine1: "আকর্ষণীয় সাইনেজ সলিউশন",
    headingHighlight: "যা সবার নজর কাড়ে।",
    description:
      "চোখধাঁধানো শপফ্রন্ট সাইনবোর্ড থেকে শুরু করে কাস্টম ব্র্যান্ডিং সলিউশন—আমরা এমন সাইনেজ তৈরি করি যা আপনার ব্যবসাকে আলাদাভাবে পরিচিত ও স্মরণীয় করে তোলে।",
    highlights: [
      "কাস্টম সাইনেজ",
      "সৃজনশীল ডিজাইন",
      "প্রফেশনাল ইনস্টলেশন",
    ],
    primaryCta: "কোটেশন নিন",
    secondaryCta: "সেবাসমূহ দেখুন",
    imageAlt: "আধুনিক কমার্শিয়াল সাইনেজ সলিউশন",
    imageEyebrow: "ডিজাইন · প্রোডাকশন · ইনস্টলেশন",
    imageHeading: "আপনার ভাবনা। আমাদের কারুশিল্প।",
    badgeTitle: "আমাদের লক্ষ্য",
    badgeSubtitle: "মান ও সৃজনশীলতা",
    bottomLabel: "আমাদের সলিউশনগুলো দেখুন",
    bottomCount: "০১ / ০৬",
  },
};

export default function ServicesHero() {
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
      className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-[#E63946]/[0.06] blur-[130px]" />

      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-32">
        {/* Breadcrumb */}
        <motion.div
          key={`breadcrumb-${lang}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-2 text-xs font-medium sm:text-sm"
          style={{ color: "var(--muted)" }}
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#E63946]"
          >
            {t.breadcrumbHome}
          </Link>

          <span>/</span>

          <span className="font-semibold text-[#E63946]">
            {t.breadcrumbCurrent}
          </span>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left Content */}
          <motion.div
            key={`left-${lang}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E63946]" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-xl text-3xl font-extrabold leading-[1.22] tracking-tight sm:text-4xl lg:text-5xl xl:text-[52px]">
              {t.headingLine1}
              <span className="mt-1.5 block text-[#E63946]">
                {t.headingHighlight}
              </span>
            </h1>

            {/* Description */}
            <p
              className="mt-6 max-w-lg text-sm leading-7 sm:text-base sm:leading-8"
              style={{ color: "var(--muted)" }}
            >
              {t.description}
            </p>

            {/* Service Highlights */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3.5">
              {t.highlights.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#E63946]"
                  />

                  <span
                    className="text-xs font-semibold sm:text-sm"
                    style={{ color: "var(--foreground)" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#E63946] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#cc2f3b] hover:shadow-lg hover:shadow-[#E63946]/20"
              >
                {t.primaryCta}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                href="#service-categories"
                className="group inline-flex items-center gap-2.5 rounded-full border px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:border-[#E63946] hover:text-[#E63946]"
                style={{ borderColor: "var(--border)" }}
              >
                {t.secondaryCta}

                <ArrowDown
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </Link>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            key={`right-${lang}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2rem]">
              <Image
                src="https://imglink.cc/cdn/ui2FGudMpL.jpg"
                alt={t.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/75">
                  {t.imageEyebrow}
                </p>

                <h2 className="mt-2 max-w-sm text-xl font-bold leading-snug text-white sm:text-2xl">
                  {t.imageHeading}
                </h2>
              </div>
            </div>

            {/* Decorative Shape */}
            <div className="pointer-events-none absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-3xl border-2 border-[#E63946]/25" />

            {/* Floating Label */}
            <div
              className="absolute -right-3 top-8 hidden rounded-2xl border p-4 shadow-xl sm:block"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#E63946]">
                {t.badgeTitle}
              </p>

              <p className="mt-1 text-sm font-bold">{t.badgeSubtitle}</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Indicator */}
        <div
          className="mt-16 flex items-center justify-between border-t pt-6 sm:mt-20"
          style={{ borderColor: "var(--border)" }}
        >
          <span
            className="text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: "var(--muted)" }}
          >
            {t.bottomLabel}
          </span>

          <span className="text-xs font-bold tracking-widest text-[#E63946]">
            {t.bottomCount}
          </span>
        </div>
      </div>
    </section>
  );
}