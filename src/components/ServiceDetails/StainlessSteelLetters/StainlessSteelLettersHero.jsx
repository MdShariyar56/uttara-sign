
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MoveDown, Sparkles } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "STAINLESS STEEL SIGNAGE",
    heading: "Give Your Brand a Bold, Premium Identity.",
    description:
      "Create a lasting impression with stainless steel letters that bring a refined, professional look to your business space.",
    primaryButton: "Get a Free Quote",
    secondaryButton: "Explore Details",
    imageAlt: "Premium stainless steel letter signage",
    bottomLabel: "PREMIUM LETTER SIGNAGE",
  },
  বাংলা: {
    badge: "স্টেইনলেস স্টিল সাইনেজ",
    heading: "আপনার ব্র্যান্ডকে দিন প্রিমিয়াম পরিচিতি।",
    description:
      "স্টেইনলেস স্টিল লেটার সাইনেজের মাধ্যমে আপনার ব্যবসার পরিবেশে যোগ করুন আধুনিক, মার্জিত ও পেশাদার লুক।",
    primaryButton: "কোটেশন নিন",
    secondaryButton: "বিস্তারিত দেখুন",
    imageAlt: "প্রিমিয়াম স্টেইনলেস স্টিল লেটার সাইনেজ",
    bottomLabel: "প্রিমিয়াম লেটার সাইনেজ",
  },
};

export default function StainlessSteelLettersHero() {
  const [language, setLanguage] = useState("EN");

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

  return (
    <section className="relative overflow-hidden bg-[var(--background)] px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2"
          >
            <Sparkles size={14} className="text-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.15em] text-[var(--muted)] sm:text-[11px]">
              {t.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-2xl text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            {t.heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8"
          >
            {t.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/get-a-quote"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
            >
              {t.primaryButton}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="#stainless-steel-details"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3.5 text-xs font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)] sm:text-sm"
            >
              {t.secondaryButton}
              <MoveDown size={15} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex items-center gap-4"
          >
            <span className="h-px w-12 bg-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--muted)] sm:text-[11px]">
              {t.bottomLabel}
            </span>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[var(--brand)]/20 sm:-right-8 sm:-top-8 sm:h-44 sm:w-44" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--surface)] sm:rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=85"
              alt={t.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-5 -left-3 rounded-xl border border-[var(--border)] bg-[var(--background)] px-5 py-4 shadow-xl sm:-bottom-6 sm:left-6 sm:px-6">
            <p className="text-[10px] font-semibold tracking-wider text-[var(--muted)]">
              UTTARA SIGN
            </p>
            <p className="mt-1 text-sm font-bold text-[var(--foreground)]">
              Stainless Steel Letters
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
