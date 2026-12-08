
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  X,
  ZoomIn,
  Images,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const galleryItems = [
  {
    id: 1,
    category: "Pylon Signs",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=90",
    size: "large",
  },
  {
    id: 2,
    category: "Monument Signs",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
    size: "small",
  },
  {
    id: 3,
    category: "Roadside Signs",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1100&q=85",
    size: "small",
  },
  {
    id: 4,
    category: "Pylon Signs",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85",
    size: "small",
  },
  {
    id: 5,
    category: "Monument Signs",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=85",
    size: "small",
  },
];

const content = {
  EN: {
    eyebrow: "VISUAL REFERENCES",
    heading: "Outdoor Signage Inspiration.",
    description:
      "Explore visual references for outdoor signage, architectural branding, and business visibility.",
    categories: ["All Designs", "Pylon Signs", "Monument Signs", "Roadside Signs"],
    labels: {
      "Pylon Signs": "Pylon Sign Reference",
      "Monument Signs": "Monument Sign Reference",
      "Roadside Signs": "Roadside Sign Reference",
    },
    view: "VIEW IMAGE",
    note: "Looking for a custom outdoor sign?",
    noteDescription:
      "Share your location, preferred design, and project requirements to discuss a suitable signage concept.",
    cta: "Start Your Project",
    close: "Close preview",
  },

  "বাংলা": {
    eyebrow: "ছবির রেফারেন্স",
    heading: "আউটডোর সাইনেজের ডিজাইন অনুপ্রেরণা।",
    description:
      "আউটডোর সাইনেজ, আর্কিটেকচারাল ব্র্যান্ডিং এবং ব্যবসার দৃশ্যমানতা বাড়ানোর কিছু ভিজ্যুয়াল রেফারেন্স দেখুন।",
    categories: ["সব ডিজাইন", "পাইলন সাইন", "মনুমেন্ট সাইন", "রোডসাইড সাইন"],
    labels: {
      "Pylon Signs": "পাইলন সাইনের রেফারেন্স",
      "Monument Signs": "মনুমেন্ট সাইনের রেফারেন্স",
      "Roadside Signs": "রোডসাইড সাইনের রেফারেন্স",
    },
    view: "ছবি দেখুন",
    note: "কাস্টম আউটডোর সাইন তৈরি করতে চান?",
    noteDescription:
      "আপনার লোকেশন, পছন্দের ডিজাইন এবং প্রজেক্টের প্রয়োজনীয়তা জানিয়ে উপযুক্ত সাইনেজ নিয়ে আলোচনা করুন।",
    cta: "প্রজেক্ট শুরু করুন",
    close: "প্রিভিউ বন্ধ করুন",
  },
};

export default function PylonOutdoorSignsGallery() {
  const [language, setLanguage] = useState("EN");
  const [activeCategory, setActiveCategory] = useState("All Designs");
  const [selectedImage, setSelectedImage] = useState(null);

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

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const t = content[language];

  const categoryValues = [
    "All Designs",
    "Pylon Signs",
    "Monument Signs",
    "Roadside Signs",
  ];

  const filteredItems =
    activeCategory === "All Designs"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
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

            <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.description}
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--brand)]">
            <Images size={23} strokeWidth={1.6} />
          </div>
        </motion.div>

        {/* Category Filter */}
        <div className="mb-9 flex gap-2 overflow-x-auto pb-3">
          {categoryValues.map((category, index) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                  : "border-[var(--border)] bg-[var(--background)] text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
              }`}
            >
              {t.categories[index]}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[250px] lg:grid-cols-3 lg:auto-rows-[260px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.button
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedImage(item)}
                className={`group relative overflow-hidden rounded-2xl bg-[var(--background)] text-left ${
                  index === 0 && activeCategory === "All Designs"
                    ? "sm:col-span-2 sm:row-span-2"
                    : ""
                }`}
                aria-label={`${t.view}: ${t.labels[item.category]}`}
              >
                <img
                  src={item.image}
                  alt={t.labels[item.category]}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                  <div>
                    <span className="mb-2 block text-[9px] font-bold tracking-[0.18em] text-white/70">
                      {t.labels[item.category]}
                    </span>

                    <h3 className="text-base font-bold text-white sm:text-lg">
                      {item.category === "Pylon Signs"
                        ? language === "EN"
                          ? "Pylon Signage"
                          : "পাইলন সাইনেজ"
                        : item.category === "Monument Signs"
                          ? language === "EN"
                            ? "Monument Signage"
                            : "মনুমেন্ট সাইনেজ"
                          : language === "EN"
                            ? "Roadside Signage"
                            : "রোডসাইড সাইনেজ"}
                    </h3>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:border-[var(--brand)]">
                    <ZoomIn size={18} />
                  </span>
                </div>

                <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight size={16} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="max-w-xl">
            <h3 className="text-base font-bold text-[var(--foreground)] sm:text-lg">
              {t.note}
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
              {t.noteDescription}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20 sm:text-sm"
          >
            {t.cta}
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>

      {/* Image Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                aria-label={t.close}
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[var(--brand)]"
              >
                <X size={20} />
              </button>

              <img
                src={selectedImage.image}
                alt={t.labels[selectedImage.category]}
                className="max-h-[78vh] w-full rounded-xl object-contain"
              />

              <p className="mt-4 text-center text-sm font-semibold text-white">
                {t.labels[selectedImage.category]}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
