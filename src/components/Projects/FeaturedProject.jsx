"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MoveUpRight, Sparkles } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";
const FALLBACK_IMAGE = "/images/services/services-hero.jpg";

const content = {
  EN: {
    eyebrow: "PROJECT SPOTLIGHT",
    headingStart: "Work Worth",
    headingHighlight: " Highlighting.",
    description:
      "A closer look at a featured signage concept and the creative direction behind it.",
    imageAlt: "Featured architectural signage project",
    imageBadge: "FEATURED CONCEPT",
    metaLeft: "01 / SELECTED WORK",
    metaRight: "SIGNAGE DESIGN",
    titleLine1: "Making Spaces",
    titleHighlight: "Stand Out.",
    projectDescription:
      "Explore a signage concept that combines visual identity, dimensional elements and a clean architectural presentation. Designed to create a strong impression within its environment.",
    categoryLabel: "CATEGORY",
    categoryValue: "Architectural Signage",
    typeLabel: "PROJECT TYPE",
    typeValue: "Brand Visibility",
    ctaLabel: "Explore More Projects",
  },
  বাংলা: {
    eyebrow: "প্রজেক্ট স্পটলাইট",
    headingStart: "বিশেষভাবে তুলে ধরার মতো",
    headingHighlight: " নির্বাচিত কাজ।",
    description:
      "একটি নির্বাচিত সাইনেজ কনসেপ্ট এবং এর পেছনের সৃজনশীল দিকনির্দেশনা কাছ থেকে দেখুন।",
    imageAlt: "নির্বাচিত আর্কিটেকচারাল সাইনেজ প্রজেক্ট",
    imageBadge: "ফিচার্ড কনসেপ্ট",
    metaLeft: "০১ / নির্বাচিত কাজ",
    metaRight: "সাইনেজ ডিজাইন",
    titleLine1: "প্রতিটি স্পেসকে করে তুলুন",
    titleHighlight: "সবচেয়ে আলাদা।",
    projectDescription:
      "ভিজ্যুয়াল আইডেন্টিটি, ডাইমেনশনাল এলিমেন্ট এবং পরিচ্ছন্ন আর্কিটেকচারাল উপস্থাপনার সমন্বয়ে তৈরি একটি সাইনেজ কনসেপ্ট দেখুন—যা পারিপার্শ্বিক পরিবেশে শক্তিশালী প্রভাব তৈরি করে।",
    categoryLabel: "ক্যাটাগরি",
    categoryValue: "আর্কিটেকচারাল সাইনেজ",
    typeLabel: "প্রজেক্টের ধরন",
    typeValue: "ব্র্যান্ড ভিজিবিলিটি",
    ctaLabel: "আরও প্রজেক্ট দেখুন",
  },
};

function SpotlightImage({ src, alt }) {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes="(max-width: 1024px) 100vw, 60vw"
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE);
        }
      }}
      className="object-cover transition-transform duration-1000 hover:scale-105"
    />
  );
}

export default function FeaturedProject() {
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
    <section className="overflow-hidden bg-[var(--background)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          key={`header-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
              <Sparkles size={15} />
              {t.eyebrow}
            </span>

            <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-[46px]">
              {t.headingStart}
              <span className="text-[var(--brand)]">{t.headingHighlight}</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Featured Project */}
        <motion.article
          key={`card-${lang}`}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="grid overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:grid-cols-[1.2fr_0.8fr]"
        >
          {/* Project Image */}
          <div className="relative min-h-[300px] overflow-hidden bg-black/5 sm:min-h-[450px] lg:min-h-[540px]">
            <SpotlightImage
              src="https://imglink.cc/cdn/A1KzN23vY2.jpg"
              alt={t.imageAlt}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <span className="absolute bottom-6 left-6 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-[11px] font-bold tracking-[0.14em] text-white backdrop-blur-md">
              {t.imageBadge}
            </span>
          </div>

          {/* Project Details */}
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-14">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold tracking-[0.16em] text-[var(--brand)]">
                {t.metaLeft}
              </span>

              <span className="text-xs font-medium tracking-wide text-[var(--muted)]">
                {t.metaRight}
              </span>
            </div>

            <h3 className="mt-8 text-2xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-3xl lg:text-[40px]">
              {t.titleLine1}
              <span className="mt-1.5 block text-[var(--brand)]">
                {t.titleHighlight}
              </span>
            </h3>

            <p className="mt-6 text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
              {t.projectDescription}
            </p>

            {/* Project Info */}
            <div className="my-8 grid grid-cols-2 gap-5 border-y border-[var(--border)] py-6">
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[var(--muted)]">
                  {t.categoryLabel}
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">
                  {t.categoryValue}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[var(--muted)]">
                  {t.typeLabel}
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">
                  {t.typeValue}
                </p>
              </div>
            </div>

            <div className="mt-auto">
              <Link
                href="#project-gallery"
                className="group inline-flex items-center gap-3 text-sm font-bold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
              >
                <span>{t.ctaLabel}</span>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white">
                  <MoveUpRight size={19} />
                </span>
              </Link>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}