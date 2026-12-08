"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "LED SIGNAGE SOLUTIONS",
    headingLine1: "Light Up Your Brand.",
    headingHighlight: "Stand Out Everywhere.",
    description:
      "Create a stronger brand presence with modern LED signage. Explore illuminated sign solutions designed to make your business more visible, recognizable and memorable.",
    primaryCta: "Get a Free Quote",
    secondaryCta: "Explore LED Solutions",
    feature1: "Eye-catching Illumination",
    feature2: "Custom Design Possibilities",
    feature3: "Business-focused Signage",
    floatingLabel: "ILLUMINATED IDENTITY",
    floatingTitle: "Make Your Brand Shine",
    floatingNote: "DESIGNED TO GET NOTICED",
  },

  বাংলা: {
    eyebrow: "এলইডি সাইনেজ সলিউশন",
    headingLine1: "আলোয় ফুটিয়ে তুলুন",
    headingHighlight: "আপনার ব্র্যান্ডকে।",
    description:
      "আধুনিক LED Signage-এর মাধ্যমে আপনার ব্র্যান্ডের উপস্থিতিকে আরও আকর্ষণীয় করে তুলুন। ব্যবসাকে আরও দৃশ্যমান ও পরিচিত করে তুলতে বেছে নিন উপযুক্ত আলোকিত সাইনেজ।",
    primaryCta: "কোটেশন নিন",
    secondaryCta: "এলইডি সলিউশন দেখুন",
    feature1: "আকর্ষণীয় আলোকসজ্জা",
    feature2: "নিজস্ব ডিজাইনের সুযোগ",
    feature3: "ব্যবসার উপযোগী সাইনেজ",
    floatingLabel: "আলোকিত ব্র্যান্ড পরিচিতি",
    floatingTitle: "আলোয় উজ্জ্বল হোক ব্র্যান্ড",
    floatingNote: "নজর কাড়ার মতো ডিজাইন",
  },
};

export default function LEDSignageHero() {
  const [lang, setLang] = useState("EN");
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const updateLanguage = () => {
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLang(savedLang === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[lang];

  return (
    <section className="relative overflow-hidden bg-[var(--background)] px-5 pb-20 pt-32 transition-colors duration-300 sm:px-8 lg:px-10 lg:pb-28 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

          {/* Left Content */}
          <div className="relative z-10">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-7 inline-flex items-center gap-3">
                <span className="h-[2px] w-9 bg-[var(--brand)]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand)]">
                  {t.eyebrow}
                </span>
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl lg:text-7xl">
                {t.headingLine1}
                <span className="mt-2 block text-[var(--brand)]">
                  {t.headingHighlight}
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base">
                {t.description}
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d72e3b] hover:shadow-xl hover:shadow-red-500/20"
                >
                  {t.primaryCta}
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <a
                  href="#led-signage-details"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 py-4 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  {t.secondaryCta}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>

              {/* Features */}
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 border-t border-[var(--border)] pt-7">
                {[t.feature1, t.feature2, t.feature3].map(
                  (feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]"
                    >
                      <CheckCircle2
                        size={15}
                        className="shrink-0 text-[var(--brand)]"
                      />
                      {feature}
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-3xl bg-[var(--surface)]">

              {!imageError && (
                <img
                  src="https://iqrorwxhkmpnli5p.ldycdn.com/cloud/ppBplKnpljSRqlromllnkp/Illuminated-Lettering-At-Night.jpg"
                  alt="Illuminated LED channel letter signage on a modern storefront at night"
                  loading="eager"
                  fetchPriority="high"
                  onError={() => setImageError(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}

              {imageError && (
                <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)]">
                  <Lightbulb
                    size={48}
                    className="text-[var(--brand)]"
                  />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/25 bg-black/20 px-4 py-2 backdrop-blur-md">
                <Lightbulb size={15} className="text-[#E63946]" />
                <span className="text-[10px] font-bold tracking-[0.15em] text-white">
                  {t.floatingLabel}
                </span>
              </div>

              <div className="absolute bottom-7 left-7 right-7">
                <span className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-white/70">
                  <Sparkles size={13} className="text-[#E63946]" />
                  {t.floatingNote}
                </span>

                <h2 className="max-w-sm text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {t.floatingTitle}
                </h2>
              </div>
            </div>

            {/* Floating Accent */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
                  <Lightbulb size={22} />
                </div>

                <div>
                  <p className="text-xs font-bold text-[var(--foreground)]">
                    LED Signage
                  </p>
                  <p className="mt-1 text-[10px] text-[var(--muted)]">
                    {t.floatingLabel}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Ring */}
            <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full border border-[var(--brand)]/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}