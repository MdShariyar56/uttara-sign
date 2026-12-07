
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  CircleHelp,
  Layers3,
  Palette,
  Workflow,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const categories = [
  {
    id: "all",
    icon: LayoutGrid,
    title: {
      EN: "All Questions",
      বাংলা: "সব প্রশ্ন",
    },
    description: {
      EN: "Explore answers to all your questions.",
      বাংলা: "আপনার সব প্রশ্নের উত্তর একসঙ্গে দেখুন।",
    },
  },
  {
    id: "general",
    icon: CircleHelp,
    title: {
      EN: "General",
      বাংলা: "সাধারণ তথ্য",
    },
    description: {
      EN: "Basic information about Uttara Sign.",
      বাংলা: "Uttara Sign সম্পর্কে সাধারণ তথ্য।",
    },
  },
  {
    id: "services",
    icon: Layers3,
    title: {
      EN: "Our Services",
      বাংলা: "আমাদের সার্ভিস",
    },
    description: {
      EN: "Learn more about our signage solutions.",
      বাংলা: "আমাদের বিভিন্ন সাইনেজ সমাধান সম্পর্কে জানুন।",
    },
  },
  {
    id: "materials",
    icon: Palette,
    title: {
      EN: "Materials & Design",
      বাংলা: "উপকরণ ও ডিজাইন",
    },
    description: {
      EN: "Understand materials and design options.",
      বাংলা: "উপকরণ এবং ডিজাইনের বিভিন্ন অপশন জানুন।",
    },
  },
  {
    id: "process",
    icon: Workflow,
    title: {
      EN: "Our Process",
      বাংলা: "কাজের প্রক্রিয়া",
    },
    description: {
      EN: "Discover how we handle your project.",
      বাংলা: "আমরা কীভাবে আপনার প্রজেক্ট সম্পন্ন করি জানুন।",
    },
  },
  {
    id: "installation",
    icon: Wrench,
    title: {
      EN: "Installation",
      বাংলা: "ইনস্টলেশন",
    },
    description: {
      EN: "Information about delivery and installation.",
      বাংলা: "ডেলিভারি এবং ইনস্টলেশন সম্পর্কে জানুন।",
    },
  },
];

const content = {
  EN: {
    eyebrow: "BROWSE BY TOPIC",
    heading: "What Would You Like to Know?",
    description:
      "Choose a topic to explore the questions related to your needs.",
    selected: "SELECTED CATEGORY",
    explore: "Explore questions",
    note: "Choose a category to make finding the right information easier.",
  },

  বাংলা: {
    eyebrow: "বিষয় অনুযায়ী খুঁজুন",
    heading: "আপনি কী জানতে চান?",
    description:
      "আপনার প্রয়োজন অনুযায়ী একটি বিষয় নির্বাচন করে সংশ্লিষ্ট প্রশ্নগুলো খুঁজে নিন।",
    selected: "নির্বাচিত ক্যাটাগরি",
    explore: "প্রশ্নগুলো দেখুন",
    note: "সহজে প্রয়োজনীয় তথ্য খুঁজে পেতে একটি ক্যাটাগরি নির্বাচন করুন।",
  },
};

export default function FAQCategories() {
  const [lang, setLang] = useState("EN");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (savedLang === "EN" || savedLang === "বাংলা") {
      setLang(savedLang);
    }

    const handleLanguageChange = (event) => {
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

    window.addEventListener(
      "uttara-language-change",
      handleLanguageChange
    );

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        handleLanguageChange
      );

      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const t = content[lang] || content.EN;

  const selectedCategory =
    categories.find((item) => item.id === activeCategory) ||
    categories[0];

  return (
    <section className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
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

        {/* Category Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeCategory === item.id;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveCategory(item.id)}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -5 }}
                className={`group relative flex min-h-[190px] flex-col items-start overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 sm:p-7 ${
                  isActive
                    ? "border-[var(--brand)] bg-[var(--background)] shadow-lg shadow-red-500/[0.06]"
                    : "border-[var(--border)] bg-[var(--background)] hover:border-[var(--brand)]"
                }`}
              >
                {/* Top Row */}
                <div className="flex w-full items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isActive
                        ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className={`transition-all duration-300 ${
                      isActive
                        ? "translate-x-0.5 -translate-y-0.5 text-[var(--brand)]"
                        : "text-[var(--muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--brand)]"
                    }`}
                  />
                </div>

                {/* Text */}
                <div className="mt-auto pt-7">
                  <h3
                    className={`text-lg font-bold transition-colors duration-300 ${
                      isActive
                        ? "text-[var(--brand)]"
                        : "text-[var(--foreground)] group-hover:text-[var(--brand)]"
                    }`}
                  >
                    {item.title[lang] || item.title.EN}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {item.description[lang] || item.description.EN}
                  </p>
                </div>

                {/* Active Bottom Line */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-full origin-left bg-[var(--brand)] transition-transform duration-500 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </motion.button>
            );
          })}
        </div>

        {/* Selected Category Information */}
        <motion.div
          key={activeCategory + lang}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.18em] text-[var(--brand)]">
              {t.selected}
            </span>

            <h3 className="mt-2 text-xl font-bold text-[var(--foreground)]">
              {selectedCategory.title[lang] ||
                selectedCategory.title.EN}
            </h3>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {selectedCategory.description[lang] ||
                selectedCategory.description.EN}
            </p>
          </div>

          <a
            href="#faq-questions"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[var(--brand)] transition-all duration-300 hover:gap-3"
          >
            {t.explore}
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

        {/* Bottom Note */}
        <p className="mt-7 text-center text-xs leading-6 text-[var(--muted)]">
          {t.note}
        </p>
      </div>
    </section>
  );
}
