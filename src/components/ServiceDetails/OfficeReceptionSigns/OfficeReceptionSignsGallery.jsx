
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Images,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "VISUAL INSPIRATION",
    heading: "Office Signage That Makes an Impression.",
    description:
      "Explore visual references for reception branding, office lettering, and professional interior signage.",
    filters: ["All Designs", "Reception", "Office Branding"],
    viewLabel: "VISUAL REFERENCE",
    note:
      "These images are illustrative design references, not verified Uttara Sign completed projects.",
  },

  "বাংলা": {
    eyebrow: "ডিজাইনের অনুপ্রেরণা",
    heading: "অফিস সাইনেজ, যা তৈরি করে সুন্দর পরিচয়।",
    description:
      "রিসেপশন ব্র্যান্ডিং, অফিস লেটারিং এবং পেশাদার ইন্টেরিয়র সাইনেজের কিছু ভিজ্যুয়াল রেফারেন্স দেখুন।",
    filters: ["সব ডিজাইন", "রিসেপশন", "অফিস ব্র্যান্ডিং"],
    viewLabel: "ডিজাইন রেফারেন্স",
    note:
      "ছবিগুলো ডিজাইনের উদাহরণ হিসেবে দেওয়া হয়েছে, এগুলো উত্তরা সাইনের যাচাইকৃত সম্পন্ন প্রজেক্ট নয়।",
  },
};

const galleryItems = [
  {
    id: 1,
    category: "Reception",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=90",
    alt: "Modern office reception interior",
    size: "large",
  },
  {
    id: 2,
    category: "Office Branding",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
    alt: "Contemporary corporate office interior",
    size: "small",
  },
  {
    id: 3,
    category: "Reception",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1100&q=85",
    alt: "Professional meeting and reception space",
    size: "small",
  },
  {
    id: 4,
    category: "Office Branding",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
    alt: "Modern workspace design",
    size: "small",
  },
  {
    id: 5,
    category: "Reception",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85",
    alt: "Bright reception and office environment",
    size: "small",
  },
];

export default function OfficeReceptionSignsGallery() {
  const [language, setLanguage] = useState("EN");
  const [activeFilter, setActiveFilter] = useState("All Designs");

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

  const filters = [
    "All Designs",
    "Reception",
    "Office Branding",
  ];

  const filteredItems =
    activeFilter === "All Designs"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeFilter
        );

  const getFilterLabel = (filter) => {
    const index = filters.indexOf(filter);
    return t.filters[index];
  };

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

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--foreground)]"
              }`}
            >
              {getFilterLabel(filter)}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[250px] lg:grid-cols-3 lg:auto-rows-[270px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className={`group relative isolate overflow-hidden rounded-3xl bg-[var(--surface)] ${
                  activeFilter === "All Designs" && item.id === 1
                    ? "sm:col-span-2 sm:row-span-2"
                    : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[9px] font-bold tracking-[0.15em] text-white/70 sm:text-[10px]">
                      <Images size={12} />
                      {t.viewLabel}
                    </span>

                    <h3 className="mt-2 text-base font-bold text-white sm:text-lg">
                      {language === "বাংলা"
                        ? item.category === "Reception"
                          ? "রিসেপশন ডিজাইন"
                          : "অফিস ব্র্যান্ডিং"
                        : item.category}
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Note */}
        <p className="mt-7 text-center text-xs leading-6 text-[var(--muted)] sm:text-sm">
          {t.note}
        </p>

      </div>
    </section>
  );
}
