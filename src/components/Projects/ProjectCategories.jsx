"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers3 } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "EXPLORE BY CATEGORY",
    heading: "Browse Our Work",
    description:
      "Explore different types of signage projects and find inspiration for your next idea.",
    selectLabel: "SELECT A CATEGORY",
    bottomNote: "Choose a category to explore relevant projects.",
    categories: [
      { name: "All Projects", value: "all", number: "01" },
      { name: "3D & Channel Letter", value: "3d-sign", number: "02" },
      { name: "LED & Illuminated", value: "led-sign", number: "03" },
      { name: "Acrylic & Glass", value: "acrylic-sign", number: "04" },
      { name: "Outdoor Signage", value: "outdoor-sign", number: "05" },
      { name: "Digital Printing", value: "digital-printing", number: "06" },
    ],
  },
  বাংলা: {
    eyebrow: "ক্যাটাগরি অনুযায়ী দেখুন",
    heading: "আমাদের কাজগুলো ঘুরে দেখুন",
    description:
      "বিভিন্ন ধরনের সাইনেজ প্রজেক্ট দেখুন এবং আপনার পরবর্তী ভাবনার জন্য অনুপ্রেরণা নিন।",
    selectLabel: "একটি ক্যাটাগরি বেছে নিন",
    bottomNote: "সংশ্লিষ্ট প্রজেক্টগুলো দেখতে একটি ক্যাটাগরি নির্বাচন করুন।",
    categories: [
      { name: "সব প্রজেক্ট", value: "all", number: "০১" },
      { name: "থ্রিডি ও চ্যানেল লেটার", value: "3d-sign", number: "০২" },
      { name: "এলইডি ও আলোকিত", value: "led-sign", number: "০৩" },
      { name: "অ্যাক্রিলিক ও গ্লাস", value: "acrylic-sign", number: "০৪" },
      { name: "আউটডোর সাইনেজ", value: "outdoor-sign", number: "০৫" },
      { name: "ডিজিটাল প্রিন্টিং", value: "digital-printing", number: "০৬" },
    ],
  },
};

export default function ProjectCategories({
  activeCategory = "all",
  onCategoryChange,
}) {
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
  const activeItem =
    t.categories.find((item) => item.value === activeCategory) ||
    t.categories[0];

  return (
    <section className="bg-[var(--background)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          key={`header-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
              <Layers3 size={15} />
              {t.eyebrow}
            </span>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl">
              {t.heading}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              {t.description}
            </p>
          </div>

          <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)]">
            {t.selectLabel}
          </span>
        </motion.div>

        {/* Category Filters */}
        <div className="border-y border-[var(--border)] py-5">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {t.categories.map((category, index) => {
              const isActive = activeCategory === category.value;

              return (
                <motion.button
                  key={`${lang}-${category.value}`}
                  type="button"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  onClick={() => onCategoryChange?.(category.value)}
                  aria-pressed={isActive}
                  className={`group flex shrink-0 items-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-[var(--brand)] bg-[var(--brand)] text-white shadow-lg shadow-[#E63946]/15"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold ${
                      isActive ? "text-white/80" : "text-[var(--muted)]"
                    }`}
                  >
                    {category.number}
                  </span>

                  <span>{category.name}</span>

                  {isActive && (
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xs leading-6 text-[var(--muted)] sm:text-sm">
            {t.bottomNote}
          </p>

          <span className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-xs font-semibold text-[var(--foreground)] sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
            {activeItem.name}
          </span>
        </div>
      </div>
    </section>
  );
}