"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Target,
  Eye,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "What Drives Us",
    headingLine1: "Our Purpose.",
    headingHighlight: "Our Direction.",
    description:
      "Everything we do is guided by a clear purpose and a vision to create better signage experiences for businesses.",
    items: [
      {
        number: "01",
        label: "OUR MISSION",
        title: "Making Every Brand Stand Out.",
        description:
          "Our mission is to create meaningful signage solutions that help businesses communicate their identity, attract attention, and build a memorable presence.",
        icon: Target,
        accent: true,
      },
      {
        number: "02",
        label: "OUR VISION",
        title: "A Better Standard of Signage.",
        description:
          "Our vision is to become a trusted name in signage by combining creative thinking, thoughtful design, and consistent quality in every project.",
        icon: Eye,
        accent: false,
      },
    ],
    brandTag: "Uttara Sign",
    bottomStatement:
      "Creative thinking. Quality craftsmanship. Meaningful impact.",
  },
  বাংলা: {
    eyebrow: "যা আমাদের অনুপ্রাণিত করে",
    headingLine1: "আমাদের লক্ষ্য।",
    headingHighlight: "আমাদের দিকনির্দেশনা।",
    description:
      "আমাদের প্রতিটি কাজ পরিচালিত হয় একটি স্পষ্ট উদ্দেশ্য ও দূরদর্শিতা নিয়ে—যাতে ব্যবসাগুলো আরও সুন্দর ও কার্যকর সাইনেজ অভিজ্ঞতা পায়।",
    items: [
      {
        number: "০১",
        label: "আমাদের মিশন",
        title: "প্রতিটি ব্র্যান্ডকে আলাদাভাবে তুলে ধরা।",
        description:
          "আমাদের মিশন হলো এমন অর্থবহ সাইনেজ সলিউশন তৈরি করা, যা ব্যবসাকে নিজস্ব পরিচয় তুলে ধরতে, নজর কাড়তে এবং স্মরণীয় উপস্থিতি গড়তে সাহায্য করে।",
        icon: Target,
        accent: true,
      },
      {
        number: "০২",
        label: "আমাদের ভিশন",
        title: "সাইনেজের আরও উন্নত মান।",
        description:
          "প্রতিটি প্রজেক্টে সৃজনশীল ভাবনা, সুচিন্তিত ডিজাইন ও ধারাবাহিক মান বজায় রেখে সাইনেজ খাতে একটি আস্থাশীল নাম হয়ে ওঠাই আমাদের ভিশন।",
        icon: Eye,
        accent: false,
      },
    ],
    brandTag: "উত্তরা সাইন",
    bottomStatement:
      "সৃজনশীল ভাবনা। মানসম্মত কারুশিল্প। অর্থবহ প্রভাব।",
  },
};

export default function MissionVision() {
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
        background: "var(--surface)",
        color: "var(--foreground)",
      }}
    >
      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#E63946]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          key={`header-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#E63946]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
              {t.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[#E63946]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl lg:text-[46px]">
            {t.headingLine1}
            <span className="mt-1.5 block text-[#E63946]">
              {t.headingHighlight}
            </span>
          </h2>

          <p
            className="mt-6 text-sm leading-7 sm:text-base sm:leading-8"
            style={{ color: "var(--muted)" }}
          >
            {t.description}
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid gap-6 lg:grid-cols-2">
          {t.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={`${lang}-${item.number}`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                className="group relative overflow-hidden rounded-3xl border p-7 transition-all duration-500 hover:-translate-y-2 sm:p-10 lg:p-12"
                style={{
                  background: item.accent
                    ? "#E63946"
                    : "var(--background)",
                  borderColor: item.accent
                    ? "#E63946"
                    : "var(--border)",
                  color: item.accent
                    ? "#ffffff"
                    : "var(--foreground)",
                  boxShadow: "0 15px 50px rgba(0,0,0,0.04)",
                }}
              >
                {/* Decorative Number */}
                <span
                  className="pointer-events-none absolute -right-3 -top-8 text-[120px] font-black leading-none sm:text-[150px]"
                  style={{
                    color: item.accent
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(127,127,127,0.07)",
                  }}
                >
                  {item.number}
                </span>

                <div className="relative z-10">
                  {/* Top */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                      style={{
                        background: item.accent
                          ? "rgba(255,255,255,0.15)"
                          : "rgba(230,57,70,0.10)",
                        color: item.accent
                          ? "#ffffff"
                          : "#E63946",
                      }}
                    >
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    <span
                      className="text-xs font-bold tracking-[0.18em]"
                      style={{
                        color: item.accent
                          ? "rgba(255,255,255,0.78)"
                          : "var(--muted)",
                      }}
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="mt-12 max-w-md">
                    <h3 className="text-2xl font-extrabold leading-snug sm:text-[28px]">
                      {item.title}
                    </h3>

                    <p
                      className="mt-4 text-sm leading-7 sm:text-base sm:leading-8"
                      style={{
                        color: item.accent
                          ? "rgba(255,255,255,0.84)"
                          : "var(--muted)",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom */}
                  <div
                    className="mt-12 flex items-center justify-between border-t pt-6"
                    style={{
                      borderColor: item.accent
                        ? "rgba(255,255,255,0.2)"
                        : "var(--border)",
                    }}
                  >
                    <span
                      className="text-xs font-semibold uppercase tracking-[0.16em]"
                      style={{
                        color: item.accent
                          ? "rgba(255,255,255,0.78)"
                          : "var(--muted)",
                      }}
                    >
                      {t.brandTag}
                    </span>

                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45"
                      style={{
                        borderColor: item.accent
                          ? "rgba(255,255,255,0.4)"
                          : "var(--border)",
                      }}
                    >
                      <ArrowUpRight size={19} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col items-center justify-center gap-3 text-center sm:flex-row"
        >
          <Sparkles size={18} className="shrink-0 text-[#E63946]" />

          <p
            className="text-sm font-medium"
            style={{ color: "var(--muted)" }}
          >
            {t.bottomStatement}
          </p>
        </motion.div>
      </div>
    </section>
  );
}