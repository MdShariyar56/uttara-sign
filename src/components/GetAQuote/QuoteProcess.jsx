
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  MessageCircle,
  Lightbulb,
  ClipboardCheck,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "OUR PROCESS",
    heading: "A Simple Process. A Clear Direction.",
    description:
      "Getting the right signage should feel simple. We follow a straightforward process to understand your requirements and move your project forward.",
    items: [
      {
        number: "01",
        title: "Share Your Requirements",
        description:
          "Tell us about your project, signage needs, preferred style and other important details.",
        icon: FileText,
      },
      {
        number: "02",
        title: "Discuss Your Ideas",
        description:
          "We discuss your expectations, understand your vision and clarify the project requirements.",
        icon: MessageCircle,
      },
      {
        number: "03",
        title: "Explore the Solution",
        description:
          "Explore suitable signage concepts, materials and design directions for your project.",
        icon: Lightbulb,
      },
      {
        number: "04",
        title: "Review Your Quote",
        description:
          "Review the proposed quotation and project details before moving forward.",
        icon: ClipboardCheck,
      },
    ],
    bottomLabel: "FROM FIRST DISCUSSION TO THE NEXT STEP",
    bottomText: "A clear process makes a better project.",
  },

  বাংলা: {
    eyebrow: "আমাদের কাজের প্রক্রিয়া",
    heading: "সহজ প্রক্রিয়া, পরিষ্কার পরিকল্পনা।",
    description:
      "আপনার প্রয়োজন অনুযায়ী সাইনেজ তৈরি করার প্রক্রিয়াটি সহজ হওয়া উচিত। আপনার চাহিদা বুঝে আমরা ধাপে ধাপে প্রজেক্টটি এগিয়ে নেওয়ার পরিকল্পনা করি।",
    items: [
      {
        number: "০১",
        title: "আপনার প্রয়োজন জানান",
        description:
          "আপনার প্রজেক্ট, সাইনেজের ধরন, পছন্দের ডিজাইন এবং প্রয়োজনীয় তথ্য আমাদের জানান।",
        icon: FileText,
      },
      {
        number: "০২",
        title: "আপনার ধারণা নিয়ে আলোচনা",
        description:
          "আপনার প্রত্যাশা ও পরিকল্পনা বুঝে প্রজেক্টের প্রয়োজনীয় বিষয়গুলো নিয়ে আলোচনা করা হয়।",
        icon: MessageCircle,
      },
      {
        number: "০৩",
        title: "উপযুক্ত সমাধান খুঁজে নিন",
        description:
          "আপনার প্রজেক্টের জন্য উপযুক্ত সাইনেজ ডিজাইন, উপকরণ এবং কাজের ধরন সম্পর্কে ধারণা নিন।",
        icon: Lightbulb,
      },
      {
        number: "০৪",
        title: "কোটেশন পর্যালোচনা করুন",
        description:
          "পরবর্তী ধাপে যাওয়ার আগে প্রস্তাবিত কোটেশন এবং প্রজেক্টের বিস্তারিত তথ্য পর্যালোচনা করুন।",
        icon: ClipboardCheck,
      },
    ],
    bottomLabel: "প্রথম আলোচনা থেকে পরবর্তী ধাপ",
    bottomText: "পরিষ্কার প্রক্রিয়া, সুন্দর প্রজেক্টের শুরু।",
  },
};

export default function QuoteProcess() {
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

        {/* Process Cards */}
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
                {/* Number & Icon */}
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
