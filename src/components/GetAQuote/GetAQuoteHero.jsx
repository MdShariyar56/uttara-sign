
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ClipboardList,
  Sparkles,
  Users,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "LET'S PLAN YOUR NEXT PROJECT",
    headingLine1: "Get a Quote",
    headingHighlight: "For Your Next Idea.",
    description:
      "Tell us what you have in mind. Share your project details and let our team help you find the right signage solution for your business.",
    primaryCta: "Request a Quote",
    secondaryCta: "Explore Our Services",
    scrollText: "A FEW DETAILS TO GET STARTED",
    sideLabel: "YOUR IDEA",
    sideHighlight: "OUR EXPERTISE",
    sideBottom: "LET'S MAKE IT HAPPEN",
  },

  বাংলা: {
    badge: "আপনার পরবর্তী প্রজেক্টের পরিকল্পনা করি",
    headingLine1: "কোটেশন নিন",
    headingHighlight: "আপনার পরবর্তী আইডিয়ার জন্য।",
    description:
      "আপনার পরিকল্পনা আমাদের জানান। প্রজেক্টের বিস্তারিত শেয়ার করুন, আমাদের টিম আপনার ব্যবসার জন্য উপযুক্ত সাইনেজ সমাধান খুঁজে দিতে সাহায্য করবে।",
    primaryCta: "কোটেশন রিকোয়েস্ট করুন",
    secondaryCta: "সার্ভিসগুলো দেখুন",
    scrollText: "শুরু করতে কিছু তথ্য দিন",
    sideLabel: "আপনার আইডিয়া",
    sideHighlight: "আমাদের দক্ষতা",
    sideBottom: "চলুন বাস্তবায়ন করি",
  },
};

export default function GetAQuoteHero() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* Left Content */}
          <div className="max-w-3xl">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
                <Sparkles size={14} className="text-[var(--brand)]" />

                <span className="text-[10px] font-bold tracking-[0.16em] text-[var(--muted)] sm:text-xs">
                  {t.badge}
                </span>
              </div>

              <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl lg:text-7xl">
                {t.headingLine1}

                <span className="mt-2 block text-[var(--brand)]">
                  {t.headingHighlight}
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                {t.description}
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#quote-form"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-500/20"
                >
                  {t.primaryCta}

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 py-4 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  {t.secondaryCta}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </motion.div>

            <motion.a
              href="#quote-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-14 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--brand)] sm:text-xs"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)]">
                <ArrowDown size={15} />
              </span>

              {t.scrollText}
            </motion.a>
          </div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">

              {/* Decorative Shapes */}
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--brand)]/10 blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand)] text-white">
                    <ClipboardList size={23} />
                  </div>

                  <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-[10px] font-bold tracking-wider text-[var(--muted)]">
                    UTTARA SIGN
                  </span>
                </div>

                <div className="mt-12">
                  <p className="text-xs font-semibold tracking-[0.15em] text-[var(--muted)]">
                    {t.sideLabel}
                  </p>

                  <div className="mt-3 space-y-3">
                    <div className="h-3 w-3/4 rounded-full bg-[var(--border)]" />
                    <div className="h-3 w-1/2 rounded-full bg-[var(--border)]" />
                  </div>
                </div>

                <div className="my-9 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--brand)]/30 bg-[var(--brand)]/10">
                    <ArrowDown size={22} className="text-[var(--brand)]" />
                  </div>
                </div>

                <div className="rounded-2xl bg-[#1D1D1D] p-6 text-white">
                  <div className="flex items-center gap-3">
                    <Sparkles size={18} className="text-[#E63946]" />

                    <span className="text-xs font-bold tracking-wider text-white/60">
                      {t.sideHighlight}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold leading-snug sm:text-3xl">
                    {t.sideBottom}
                  </h3>

                  <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "75%" }}
                      transition={{ duration: 1.2, delay: 0.5 }}
                      className="h-full rounded-full bg-[#E63946]"
                    />
                  </div>
                </div>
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
              className="absolute -right-3 top-16 hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 shadow-xl sm:block"
            >
              <Users size={23} className="text-[var(--brand)]" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
