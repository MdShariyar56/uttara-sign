
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers3, Sparkles } from "lucide-react";
import Link from "next/link";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "ACP BRANDING TYPES",
    heading: "Explore Different ACP Solutions.",
    description:
      "Discover different ways ACP panels can transform commercial spaces and create a distinctive brand appearance.",
    cards: [
      {
        title: "ACP Exterior Cladding",
        category: "BUILDING FACADE",
        description:
          "Create a modern exterior appearance with carefully planned ACP panel layouts and finishes.",
        features: [
          "Contemporary facade design",
          "Multiple color options",
          "Clean panel arrangement",
        ],
      },
      {
        title: "ACP Shopfront Branding",
        category: "RETAIL & STOREFRONT",
        description:
          "Give your storefront a coordinated look with ACP panels and integrated signage elements.",
        features: [
          "Custom storefront layouts",
          "Brand-focused appearance",
          "Signage integration options",
        ],
      },
      {
        title: "Decorative ACP Panels",
        category: "INTERIOR & FEATURE WALL",
        description:
          "Use decorative panel designs to create visually appealing surfaces in selected commercial spaces.",
        features: [
          "Modern surface styling",
          "Flexible design patterns",
          "Custom panel combinations",
        ],
      },
    ],
    note:
      "Every ACP project can be planned around the space, design preference and project requirements.",
    button: "Discuss Your Project",
  },

  "বাংলা": {
    eyebrow: "ACP ব্র্যান্ডিংয়ের ধরন",
    heading: "জেনে নিন বিভিন্ন ACP সলিউশন।",
    description:
      "ACP প্যানেলের বিভিন্ন ব্যবহার সম্পর্কে জানুন, যা কমার্শিয়াল স্পেসকে আধুনিক ও আকর্ষণীয় পরিচিতি দিতে পারে।",
    cards: [
      {
        title: "ACP এক্সটেরিয়র ক্ল্যাডিং",
        category: "বিল্ডিং ফ্যাসাড",
        description:
          "পরিকল্পিত ACP প্যানেল লেআউট ও ফিনিশিংয়ের মাধ্যমে ভবনের বাহ্যিক অংশে আধুনিক লুক তৈরি করুন।",
        features: [
          "আধুনিক ফ্যাসাড ডিজাইন",
          "বিভিন্ন রঙের অপশন",
          "পরিচ্ছন্ন প্যানেল বিন্যাস",
        ],
      },
      {
        title: "ACP শপফ্রন্ট ব্র্যান্ডিং",
        category: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "ACP প্যানেল ও সমন্বিত সাইনেজের মাধ্যমে আপনার দোকানের জন্য তৈরি করুন আকর্ষণীয় লুক।",
        features: [
          "কাস্টম স্টোরফ্রন্ট লেআউট",
          "ব্র্যান্ডভিত্তিক ডিজাইন",
          "সাইনেজ যুক্ত করার সুযোগ",
        ],
      },
      {
        title: "ডেকোরেটিভ ACP প্যানেল",
        category: "ইন্টেরিয়র ও ফিচার ওয়াল",
        description:
          "নির্বাচিত কমার্শিয়াল স্পেসে আকর্ষণীয় সারফেস তৈরি করতে ব্যবহার করুন ডেকোরেটিভ প্যানেল ডিজাইন।",
        features: [
          "আধুনিক সারফেস স্টাইল",
          "বিভিন্ন ডিজাইন প্যাটার্ন",
          "কাস্টম প্যানেল কম্বিনেশন",
        ],
      },
    ],
    note:
      "প্রতিটি ACP প্রজেক্ট পরিকল্পনা করা যায় স্পেস, ডিজাইনের পছন্দ এবং প্রজেক্টের প্রয়োজন অনুযায়ী।",
    button: "প্রজেক্ট নিয়ে আলোচনা করুন",
  },
};

const images = [
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function ACPBrandingTypes() {
  const [language, setLanguage] = useState("EN");
  const [failedImages, setFailedImages] = useState({});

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

  const handleImageError = (index, event) => {
    if (!failedImages[index]) {
      setFailedImages((prev) => ({ ...prev, [index]: true }));
      event.currentTarget.src = images[index].fallback;
    } else {
      event.currentTarget.style.display = "none";
    }
  };

  return (
    <section className="bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2">
            <Layers3 size={16} className="text-[var(--brand)]" />

            <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:-translate-y-2 hover:border-[var(--brand)]/40 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-[250px] overflow-hidden bg-[var(--surface)] sm:h-[280px]">
                <img
                  src={images[index].src}
                  alt={card.title}
                  loading="lazy"
                  onError={(event) => handleImageError(index, event)}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5">
                  <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-white backdrop-blur-md">
                    {card.category}
                  </span>
                </div>

                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1D1D1D] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {card.description}
                </p>

                <div className="my-6 h-px bg-[var(--border)]" />

                <div className="space-y-3">
                  {card.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
                        <Sparkles size={11} />
                      </span>

                      <span className="text-xs font-medium text-[var(--foreground)] sm:text-sm">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <p className="max-w-2xl text-sm leading-7 text-[var(--foreground)] sm:text-[15px]">
            {t.note}
          </p>

          <Link
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
          >
            {t.button}
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
