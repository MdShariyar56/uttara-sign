
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lightbulb,
  Layers3,
  Building2,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "SIGNAGE SOLUTIONS",
    heading: "Explore Office & Reception Sign Types.",
    description:
      "Discover signage styles that can bring your workplace identity to life, from elegant reception displays to modern office branding.",
    explore: "Explore Design",
    items: [
      {
        number: "01",
        title: "Reception Logo Signs",
        description:
          "Create a memorable welcome area with a professionally presented brand logo behind your reception desk.",
        tag: "BRAND IDENTITY",
        imageAlt: "Modern reception desk with wall logo branding",
      },
      {
        number: "02",
        title: "3D Office Letter Signs",
        description:
          "Add depth and character to office walls with dimensional lettering and carefully selected finishes.",
        tag: "DIMENSIONAL DESIGN",
        imageAlt: "Three dimensional lettering on a modern office wall",
      },
      {
        number: "03",
        title: "Office Directional Signs",
        description:
          "Make workplace navigation easier with clear signs for meeting rooms, departments, and shared spaces.",
        tag: "WAYFINDING",
        imageAlt: "Modern office directional signage and wayfinding",
      },
    ],
  },

  "বাংলা": {
    eyebrow: "সাইনেজ সলিউশন",
    heading: "অফিস ও রিসেপশন সাইনের বিভিন্ন ধরন।",
    description:
      "আকর্ষণীয় রিসেপশন ডিসপ্লে থেকে আধুনিক অফিস ব্র্যান্ডিং পর্যন্ত আপনার কর্মস্থলের পরিচয় ফুটিয়ে তুলতে বেছে নিন উপযুক্ত সাইনেজ ডিজাইন।",
    explore: "ডিজাইন দেখুন",
    items: [
      {
        number: "০১",
        title: "রিসেপশন লোগো সাইন",
        description:
          "রিসেপশন ডেস্কের পেছনে সুন্দরভাবে ব্র্যান্ডের লোগো উপস্থাপনের মাধ্যমে তৈরি করুন আকর্ষণীয় স্বাগত পরিবেশ।",
        tag: "ব্র্যান্ড পরিচিতি",
        imageAlt: "দেয়ালে লোগোসহ আধুনিক রিসেপশন ডেস্ক",
      },
      {
        number: "০২",
        title: "থ্রিডি অফিস লেটার সাইন",
        description:
          "ত্রিমাত্রিক অক্ষর ও মানানসই ফিনিশিংয়ের মাধ্যমে অফিসের দেয়ালে যোগ করুন নতুন মাত্রা ও সৌন্দর্য।",
        tag: "আকর্ষণীয় ডিজাইন",
        imageAlt: "আধুনিক অফিসের দেয়ালে থ্রিডি লেটার সাইন",
      },
      {
        number: "০৩",
        title: "অফিস দিকনির্দেশনা সাইন",
        description:
          "মিটিং রুম, বিভিন্ন বিভাগ ও গুরুত্বপূর্ণ স্থান সহজে খুঁজে পেতে ব্যবহার করুন পরিষ্কার দিকনির্দেশনা সাইন।",
        tag: "দিকনির্দেশনা",
        imageAlt: "আধুনিক অফিসের দিকনির্দেশনা সাইনেজ",
      },
    ],
  },
};

const icons = [Building2, Layers3, Lightbulb];

const images = [
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
];

export default function OfficeReceptionSignsTypes() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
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

  const t = content[language];

  return (
    <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
            <Sparkles size={14} />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-[1.3] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, index) => {
            const Icon = icons[index];

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/5"
              >
                {/* Image */}
                <div className="relative h-[250px] overflow-hidden bg-[var(--border)] sm:h-[280px]">
                  <img
                    src={images[index]}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-black/20 text-sm font-semibold text-white backdrop-blur-md">
                    {item.number}
                  </div>

                  <div className="absolute bottom-5 left-5">
                    <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[9px] font-semibold tracking-[0.15em] text-white backdrop-blur-md sm:text-[10px]">
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)]">
                      <Icon size={21} />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)]">
                      UTTARA SIGN
                    </span>

                    <span className="flex items-center gap-2 text-xs font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                      {t.explore}
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
