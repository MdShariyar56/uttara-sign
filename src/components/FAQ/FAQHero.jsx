
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircleQuestion,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Got Questions? We've Got Answers.",
    description:
      "Find helpful answers about our signage services, materials, design process, installation, and everything in between.",
    primaryButton: "Explore Questions",
    secondaryButton: "Contact Us",
    cardLabel: "NEED A LITTLE HELP?",
    cardTitle: "We're Here to Help.",
    cardDescription:
      "Can't find the answer you're looking for? Let's talk about your project.",
    cardButton: "Talk to Our Team",
  },

  বাংলা: {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "আপনার প্রশ্নের উত্তর আমাদের কাছে আছে।",
    description:
      "আমাদের সাইনেজ সার্ভিস, উপকরণ, ডিজাইন প্রক্রিয়া, ইনস্টলেশন এবং অন্যান্য বিষয় সম্পর্কে প্রয়োজনীয় উত্তর খুঁজে নিন।",
    primaryButton: "প্রশ্নগুলো দেখুন",
    secondaryButton: "যোগাযোগ করুন",
    cardLabel: "সাহায্য প্রয়োজন?",
    cardTitle: "আমরা আছি আপনার পাশে।",
    cardDescription:
      "আপনার প্রয়োজনীয় উত্তর খুঁজে পাচ্ছেন না? আপনার প্রজেক্ট নিয়ে আমাদের সঙ্গে কথা বলুন।",
    cardButton: "আমাদের সঙ্গে কথা বলুন",
  },
};

export default function FAQHero() {
  const [lang, setLang] = useState("EN");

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

  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-24 sm:py-28 lg:py-32">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[var(--border)] opacity-60" />

      <div className="pointer-events-none absolute -right-20 -top-20 h-[340px] w-[340px] rounded-full border border-[var(--border)] opacity-60" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[var(--brand)] opacity-[0.04] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.75fr] lg:gap-20">

          {/* Left Content */}
          <motion.div
            key={`hero-content-${lang}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Eyebrow */}
            <div className="mb-7 inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />

              <span className="text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
                {t.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              {t.heading}
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              {t.description}
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Link
                href="#faq-questions"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-500/20"
              >
                {t.primaryButton}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 py-4 text-sm font-bold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                {t.secondaryButton}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </div>
          </motion.div>

          {/* Right FAQ Card */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-xl shadow-black/[0.03] sm:p-9">

              {/* Top Row */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--muted)]">
                  UTTARA SIGN
                </span>

                <Sparkles
                  size={19}
                  className="text-[var(--brand)]"
                />
              </div>

              {/* Icon */}
              <div className="mt-12 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand)] text-white shadow-lg shadow-red-500/20">
                <MessageCircleQuestion
                  size={31}
                  strokeWidth={1.7}
                />
              </div>

              {/* Card Content */}
              <span className="mt-8 block text-[10px] font-bold tracking-[0.18em] text-[var(--brand)]">
                {t.cardLabel}
              </span>

              <h2 className="mt-3 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                {t.cardTitle}
              </h2>

              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {t.cardDescription}
              </p>

              {/* Card Footer */}
              <div className="mt-9 flex items-center justify-between border-t border-[var(--border)] pt-6">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
                >
                  {t.cardButton}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--brand)]">
                  <MessageCircleQuestion size={18} />
                </div>

              </div>
            </div>

            {/* Floating Decoration */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-4 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] shadow-lg sm:-right-6"
            >
              <Sparkles
                size={23}
                className="text-[var(--brand)]"
              />
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
