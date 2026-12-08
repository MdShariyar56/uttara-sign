
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";

const content = {
  EN: {
    eyebrow: "OUR VISUAL INSPIRATION",
    heading: "Storefront Signage in Focus.",
    description:
      "Explore visual references that highlight different storefront styles, architectural details and signage possibilities.",
    categories: ["All Designs", "Illuminated", "Modern Facades"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=90",
        title: "Retail Storefront",
        category: "Modern Facades",
        size: "large",
      },
      {
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
        title: "Restaurant Exterior",
        category: "Illuminated",
        size: "small",
      },
      {
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        title: "Commercial Architecture",
        category: "Modern Facades",
        size: "small",
      },
      {
        src: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=85",
        title: "Shopping Destination",
        category: "Modern Facades",
        size: "small",
      },
      {
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=90",
        title: "Hospitality Entrance",
        category: "Illuminated",
        size: "large",
      },
    ],
    bottomTitle: "Have a Design in Mind?",
    bottomText:
      "Share your storefront idea with us and let's explore a suitable signage direction for your business.",
    button: "Get a Quote",
    empty: "No images found in this category.",
  },

  বাংলা: {
    eyebrow: "আমাদের ভিজ্যুয়াল অনুপ্রেরণা",
    heading: "স্টোরফ্রন্ট সাইনেজের নানা সম্ভাবনা।",
    description:
      "বিভিন্ন স্টোরফ্রন্ট স্টাইল, আর্কিটেকচারাল ডিটেইল এবং সাইনেজ ডিজাইনের সম্ভাবনা দেখুন।",
    categories: ["সব ডিজাইন", "আলোকিত ডিজাইন", "আধুনিক ফ্যাসাড"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=90",
        title: "রিটেইল স্টোরফ্রন্ট",
        category: "আধুনিক ফ্যাসাড",
        size: "large",
      },
      {
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
        title: "রেস্টুরেন্ট এক্সটেরিয়র",
        category: "আলোকিত ডিজাইন",
        size: "small",
      },
      {
        src: "https://images.unsplash.com/photo-148640614614?auto=format&fit=crop&w=1000&q=85",
        title: "কমার্শিয়াল আর্কিটেকচার",
        category: "আধুনিক ফ্যাসাড",
        size: "small",
      },
      {
        src: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=85",
        title: "শপিং ডেস্টিনেশন",
        category: "আধুনিক ফ্যাসাড",
        size: "small",
      },
      {
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=90",
        title: "হসপিটালিটি এন্ট্রান্স",
        category: "আলোকিত ডিজাইন",
        size: "large",
      },
    ],
    bottomTitle: "আপনার পছন্দের কোনো ডিজাইন আছে?",
    bottomText:
      "আপনার স্টোরফ্রন্টের ধারণাটি আমাদের জানান। আপনার ব্যবসার জন্য উপযুক্ত সাইনেজ ডিজাইন নিয়ে আলোচনা করি।",
    button: "কোটেশন নিন",
    empty: "এই ক্যাটাগরিতে কোনো ছবি পাওয়া যায়নি।",
  },
};

export default function ShopfrontSignageGallery() {
  const [language, setLanguage] = useState("EN");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const updateLanguage = () => {
      const saved = localStorage.getItem("uttara-language");
      setLanguage(saved === "বাংলা" ? "বাংলা" : "EN");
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

  const categoryValues =
    language === "বাংলা"
      ? ["all", "Illuminated", "Modern Facades"]
      : ["all", "Illuminated", "Modern Facades"];

  const filteredImages =
    activeCategory === "all"
      ? t.images
      : t.images.filter((image) => image.category ===
          (language === "বাংলা"
            ? activeCategory === "Illuminated"
              ? "আলোকিত ডিজাইন"
              : "আধুনিক ফ্যাসাড"
            : activeCategory));

  const categoryLabels = t.categories;

  return (
    <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 flex items-center justify-center gap-2"
          >
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
          >
            {t.heading}
          </motion.h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-9 flex flex-wrap items-center justify-center gap-2.5">
          {categoryLabels.map((label, index) => {
            const value = categoryValues[index];

            return (
              <button
                key={value}
                onClick={() => setActiveCategory(value)}
                className={`rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 sm:text-sm ${
                  activeCategory === value
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filteredImages.length > 0 ? (
          <motion.div
            layout
            className="grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredImages.map((item, index) => (
              <motion.div
                layout
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl bg-[var(--surface)] ${
                  item.size === "large"
                    ? "sm:col-span-2 sm:row-span-2"
                    : ""
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <span className="mb-2 inline-block rounded-full border border-white/30 bg-black/20 px-3 py-1 text-[10px] font-medium text-white backdrop-blur-md">
                      {item.category}
                    </span>

                    <h3 className="text-lg font-semibold text-white sm:text-xl">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                    <ArrowUpRight size={19} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <ImageIcon size={30} className="mb-3 text-[var(--muted)]" />
            <p className="text-sm text-[var(--muted)]">{t.empty}</p>
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-12 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
              {t.bottomTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {t.bottomText}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d52f3d] sm:text-sm"
          >
            {t.button}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
