
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Layers3,
  Palette,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "OUR APPROACH",
    heading: "Every Detail Has a Purpose.",
    description:
      "Great signage is more than just a visual element. It takes thoughtful design, the right materials and careful execution to create something memorable.",
    items: [
      {
        number: "01",
        title: "Creative Thinking",
        description:
          "Every project starts with understanding the idea and finding a creative direction.",
        icon: Lightbulb,
      },
      {
        number: "02",
        title: "Material Selection",
        description:
          "Choosing suitable materials and finishes for the intended signage application.",
        icon: Layers3,
      },
      {
        number: "03",
        title: "Visual Precision",
        description:
          "Paying attention to typography, colors and details for a cohesive visual result.",
        icon: Palette,
      },
      {
        number: "04",
        title: "Careful Execution",
        description:
          "Bringing the approved design to life with attention to quality and finishing.",
        icon: Wrench,
      },
    ],
    bottomLabel: "FROM IDEA TO EXECUTION",
    bottomText: "Thoughtful work. Meaningful results.",
  },

  বাংলা: {
    eyebrow: "আমাদের কাজের পদ্ধতি",
    heading: "প্রতিটি খুঁটিনাটির পেছনে রয়েছে উদ্দেশ্য।",
    description:
      "একটি ভালো সাইনেজ শুধু দেখার বিষয় নয়। সুন্দর ও কার্যকর ফলাফল তৈরি করতে প্রয়োজন সঠিক পরিকল্পনা, উপযুক্ত উপকরণ এবং যত্নসহকারে কাজ সম্পন্ন করা।",
    items: [
      {
        number: "০১",
        title: "সৃজনশীল চিন্তাভাবনা",
        description:
          "প্রতিটি কাজ শুরু হয় আপনার ধারণা বোঝা এবং সঠিক ডিজাইন পরিকল্পনা তৈরি করার মাধ্যমে।",
        icon: Lightbulb,
      },
      {
        number: "০২",
        title: "উপকরণ নির্বাচন",
        description:
          "সাইনেজের ধরন ও ব্যবহারের উপযোগী উপকরণ এবং ফিনিশিং নির্বাচন করা।",
        icon: Layers3,
      },
      {
        number: "০৩",
        title: "নিখুঁত ভিজ্যুয়াল ডিজাইন",
        description:
          "সুন্দর ও সামঞ্জস্যপূর্ণ ডিজাইনের জন্য ফন্ট, রং এবং প্রতিটি খুঁটিনাটিতে গুরুত্ব দেওয়া।",
        icon: Palette,
      },
      {
        number: "০৪",
        title: "যত্নসহকারে বাস্তবায়ন",
        description:
          "অনুমোদিত ডিজাইনকে মানসম্মত ফিনিশিং ও যত্নের সঙ্গে বাস্তবে রূপ দেওয়া।",
        icon: Wrench,
      },
    ],
    bottomLabel: "ধারণা থেকে বাস্তবায়ন",
    bottomText: "যত্নসহকারে কাজ, অর্থবহ ফলাফল।",
  },
};

export default function ProjectStats() {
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
    <section className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[var(--brand)] opacity-[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Approach Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={`${lang}-${item.number}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative flex min-h-[290px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)] sm:p-7"
              >
                {/* Number */}
                <div className="flex items-start justify-between">
                  <span className="text-xs font-bold tracking-widest text-[var(--muted)]">
                    {item.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-all duration-500 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                </div>

                {/* Content */}
                <div className="mt-auto pt-12">
                  <h3 className="text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)]">
              {t.bottomLabel}
            </span>

            <p className="mt-2 text-lg font-semibold text-[var(--foreground)] sm:text-xl">
              {t.bottomText}
            </p>
          </div>

          <ArrowUpRight
            size={28}
            className="text-[var(--brand)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
