
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Images, Maximize2 } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "PRINTING INSPIRATION",
    heading: "Explore Different Printing Styles.",
    description:
      "A collection of visual references showing how printed graphics can bring ideas, promotions, and brand communication to life.",
    filters: ["All Designs", "Banners", "Posters", "Graphics"],
    viewLabel: "PRINT INSPIRATION",
    note: "Looking for something different?",
    noteDescription:
      "Share your idea with us and explore a print solution that fits your project.",
    button: "Start Your Project",
    images: [
      {
        title: "Creative Banner Design",
        category: "Banners",
        image:
          "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?auto=format&fit=crop&w=1200&q=85",
      },
      {
        title: "Promotional Visuals",
        category: "Posters",
        image:
          "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=85",
      },
      {
        title: "Modern Graphic Design",
        category: "Graphics",
        image:
          "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1200&q=85",
      },
      {
        title: "Event Display Inspiration",
        category: "Banners",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
      },
      {
        title: "Brand Communication",
        category: "Graphics",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=85",
      },
    ],
  },

  "বাংলা": {
    eyebrow: "প্রিন্টিং ডিজাইনের অনুপ্রেরণা",
    heading: "দেখে নিন বিভিন্ন ধরনের প্রিন্টিং ডিজাইন।",
    description:
      "প্রিন্টেড গ্রাফিক্সের মাধ্যমে কীভাবে বিভিন্ন ধারণা, প্রচারণা এবং ব্র্যান্ডের বার্তা সুন্দরভাবে উপস্থাপন করা যায় তার কিছু ভিজ্যুয়াল উদাহরণ।",
    filters: ["সব ডিজাইন", "ব্যানার", "পোস্টার", "গ্রাফিক্স"],
    viewLabel: "প্রিন্টিং ডিজাইনের অনুপ্রেরণা",
    note: "ভিন্ন কিছু করতে চাইছেন?",
    noteDescription:
      "আপনার ধারণাটি আমাদের সঙ্গে শেয়ার করুন এবং প্রজেক্টের উপযোগী প্রিন্টিং সলিউশন খুঁজে নিন।",
    button: "প্রজেক্ট শুরু করুন",
    images: [
      {
        title: "ক্রিয়েটিভ ব্যানার ডিজাইন",
        category: "Banners",
        image:
          "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?auto=format&fit=crop&w=1200&q=85",
      },
      {
        title: "প্রমোশনাল ভিজ্যুয়াল",
        category: "Posters",
        image:
          "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=85",
      },
      {
        title: "মডার্ন গ্রাফিক ডিজাইন",
        category: "Graphics",
        image:
          "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1200&q=85",
      },
      {
        title: "ইভেন্ট ডিসপ্লে ডিজাইন",
        category: "Banners",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
      },
      {
        title: "ব্র্যান্ড কমিউনিকেশন",
        category: "Graphics",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=85",
      },
    ],
  },
};

const categoryValues = ["All", "Banners", "Posters", "Graphics"];

export default function DigitalPrintingBannersGallery() {
  const [language, setLanguage] = useState("EN");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[language];

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return t.images;

    return t.images.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory, t.images]);

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    setSelectedImage(null);
  }, [activeCategory, language]);

  return (
    <section className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--brand)]" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>

            <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.description}
            </p>
          </div>

          <div className="flex items-center gap-3 text-[var(--muted)]">
            <Images size={21} className="text-[var(--brand)]" />
            <span className="text-xs font-semibold">
              {filteredImages.length}{" "}
              {language === "বাংলা" ? "টি ডিজাইন" : "Visual References"}
            </span>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categoryValues.map((category, index) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                    : "border-[var(--border)] bg-[var(--background)] text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                }`}
              >
                {t.filters[index]}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="mt-8 grid auto-rows-[210px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[230px] lg:grid-cols-3 lg:auto-rows-[250px]">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, index) => (
              <motion.button
                type="button"
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedImage(item)}
                className={`group relative isolate overflow-hidden rounded-2xl bg-[#242424] text-left ${
                  index === 0 && activeCategory === "All"
                    ? "sm:col-span-2 sm:row-span-2"
                    : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[9px] font-bold tracking-[0.17em] text-white/70 sm:text-[10px]">
                        {t.viewLabel}
                      </span>

                      <h3 className="mt-2 text-base font-bold text-white sm:text-lg">
                        {item.title}
                      </h3>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                      <Maximize2 size={17} />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Image Preview */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#1d1d1d]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close image preview"
                  className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-[var(--brand)]"
                >
                  ×
                </button>

                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="max-h-[75vh] w-full object-contain"
                />

                <div className="p-5">
                  <p className="text-base font-semibold text-white">
                    {selectedImage.title}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <h3 className="text-lg font-bold text-[var(--foreground)] sm:text-xl">
              {t.note}
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
              {t.noteDescription}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:text-sm"
          >
            {t.button}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
