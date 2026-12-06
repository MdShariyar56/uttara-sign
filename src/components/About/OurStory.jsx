"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    imageAlt: "Signage production and craftsmanship",
    badgeTitle: "Built With Purpose",
    badgeSubtitle: "Quality in every detail",
    eyebrow: "Our Story",
    headingLine1: "More Than Signs.",
    headingHighlight: "We Create Identity.",
    paragraph1:
      "At Uttara Sign, we believe that every business deserves to be seen and remembered. A sign is more than just a visual element — it represents a brand's identity, personality, and first impression.",
    paragraph2:
      "Our focus is on creating signage solutions that combine creativity, thoughtful design, and quality craftsmanship. From concept to final installation, we aim to make every project meaningful and impactful.",
    highlights: [
      "Creative and custom signage solutions",
      "Attention to detail and finishing",
      "Quality-focused production process",
      "Professional customer support",
    ],
    ctaLink: "Discover Our Work",
  },
  বাংলা: {
    imageAlt: "সাইনেজ প্রোডাকশন ও কারুশিল্প",
    badgeTitle: "লক্ষ্য নিয়ে তৈরি",
    badgeSubtitle: "প্রতিটি খুঁটিনাটিতে মানের নিশ্চয়তা",
    eyebrow: "আমাদের গল্প",
    headingLine1: "শুধু সাইনবোর্ড নয়।",
    headingHighlight: "আমরা পরিচয় গড়ে তুলি।",
    paragraph1:
      "উত্তরা সাইনে আমরা বিশ্বাস করি প্রতিটি ব্যবসার দৃশ্যমান ও স্মরণীয় হয়ে ওঠার অধিকার রয়েছে। একটি সাইন কেবল দৃশ্যমান উপাদান নয়—এটি একটি ব্র্যান্ডের পরিচয়, ব্যক্তিত্ব ও প্রথম ছাপকে তুলে ধরে।",
    paragraph2:
      "আমাদের মূল লক্ষ্য হলো সৃজনশীলতা, সুচিন্তিত ডিজাইন ও মানসম্মত কারুশিল্পের সমন্বয়ে সাইনেজ সলিউশন তৈরি করা। প্রাথমিক ভাবনা থেকে চূড়ান্ত ইনস্টলেশন পর্যন্ত প্রতিটি প্রজেক্টকে অর্থবহ ও কার্যকর করে তোলাই আমাদের উদ্দেশ্য।",
    highlights: [
      "সৃজনশীল ও কাস্টম সাইনেজ সলিউশন",
      "খুঁটিনাটি কাজ ও নিখুঁত ফিনিশিংয়ে গুরুত্ব",
      "মানসম্মত প্রোডাকশন প্রক্রিয়া",
      "প্রফেশনাল কাস্টমার সাপোর্ট",
    ],
    ctaLink: "আমাদের কাজ দেখুন",
  },
};

export default function OurStory() {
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
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Image Side */}
          <motion.div
            key={`img-${lang}`}
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/4.3]">
                <Image
                  src="https://imglink.cc/cdn/nxAwjcWIdG.jpg"
                  alt={t.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
            </div>

            {/* Floating Accent */}
            <div
              className="absolute -bottom-7 -right-5 hidden rounded-2xl border p-5 shadow-xl sm:block"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/10 text-[#E63946]">
                  <Sparkles size={22} />
                </div>

                <div>
                  <p className="text-sm font-bold">{t.badgeTitle}</p>
                  <p
                    className="mt-1 text-xs"
                    style={{ color: "var(--muted)" }}
                  >
                    {t.badgeSubtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Shape */}
            <div className="pointer-events-none absolute -left-5 -top-5 -z-10 h-28 w-28 rounded-3xl border-2 border-[#E63946]/20" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            key={`content-${lang}`}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            {/* Label */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#E63946]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              {t.headingLine1}
              <span className="mt-1.5 block text-[#E63946]">
                {t.headingHighlight}
              </span>
            </h2>

            {/* Description */}
            <div
              className="mt-7 space-y-5 text-sm leading-7 sm:text-base sm:leading-8"
              style={{ color: "var(--muted)" }}
            >
              <p>{t.paragraph1}</p>
              <p>{t.paragraph2}</p>
            </div>

            {/* Highlights */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {t.highlights.map((item, index) => (
                <motion.div
                  key={`${lang}-${item}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-[#E63946]"
                  />

                  <span
                    className="text-sm font-medium leading-6"
                    style={{ color: "var(--foreground)" }}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Bottom Link */}
            <div className="mt-10">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 text-sm font-bold text-[#E63946]"
              >
                {t.ctaLink}

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E63946]/30 transition-all duration-300 group-hover:bg-[#E63946] group-hover:text-white">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}