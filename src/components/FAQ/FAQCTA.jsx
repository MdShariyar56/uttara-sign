
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "WE'RE HERE TO HELP",
    headingLine1: "Still Have",
    headingHighlight: "Questions?",
    description:
      "Every project is different, and we understand you may need a little more information before getting started. Whether you have questions about our services, materials, pricing, or process, our team is ready to help.",
    primaryCta: "Get a Free Quote",
    secondaryCta: "Talk to Our Team",
    topLabel: "ASK",
    bottomLabel: "CONNECT",
    footerNote: "YOUR QUESTIONS DESERVE THE RIGHT ANSWERS",
  },
  বাংলা: {
    badge: "আমরা সাহায্য করতে প্রস্তুত",
    headingLine1: "এখনো কি কোনো",
    headingHighlight: "প্রশ্ন আছে?",
    description:
      "প্রতিটি প্রজেক্ট আলাদা, তাই কাজ শুরু করার আগে আপনার আরও কিছু জানার প্রয়োজন হতে পারে। আমাদের সার্ভিস, উপকরণ, মূল্য কিংবা কাজের প্রক্রিয়া সম্পর্কে যেকোনো প্রশ্নে আমাদের টিম আপনাকে সাহায্য করতে প্রস্তুত।",
    primaryCta: "ফ্রি কোটেশন নিন",
    secondaryCta: "আমাদের সাথে কথা বলুন",
    topLabel: "জিজ্ঞাসা",
    bottomLabel: "যোগাযোগ",
    footerNote: "আপনার প্রতিটি প্রশ্নের জন্য রয়েছে সঠিক উত্তর",
  },
};

export default function FAQCTA() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-[#1D1D1D] px-7 py-14 sm:px-12 sm:py-16 lg:px-20 lg:py-20"
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-8 -top-20 h-72 w-72 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#E63946]/10 blur-3xl" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
            {/* Text Content */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2"
              >
                <Sparkles size={14} className="text-[#E63946]" />

                <span className="text-[11px] font-bold tracking-[0.18em] text-white/80 sm:text-xs">
                  {t.badge}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                {t.headingLine1}

                <span className="mt-1.5 block text-[#E63946]">
                  {t.headingHighlight}
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
              >
                {t.description}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-9 flex flex-col gap-4 sm:flex-row"
              >
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d72e3b] hover:shadow-xl hover:shadow-red-500/20"
                >
                  <span>{t.primaryCta}</span>

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10"
                >
                  <MessageCircle size={17} />

                  <span>{t.secondaryCta}</span>

                  <MoveUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </motion.div>
            </div>

            {/* Decorative Side Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="relative mx-auto hidden h-56 w-56 items-center justify-center lg:flex xl:h-64 xl:w-64"
            >
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="absolute inset-5 rounded-full border border-white/10" />
              <div className="absolute inset-10 rounded-full border border-[#E63946]/40" />

              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#E63946] shadow-2xl shadow-red-500/20 xl:h-32 xl:w-32">
                <ArrowUpRight
                  size={54}
                  strokeWidth={1.3}
                  className="text-white"
                />
              </div>

              <span className="absolute -right-1 top-8 text-xs font-bold tracking-widest text-white/50">
                {t.topLabel}
              </span>

              <span className="absolute -bottom-1 left-2 text-xs font-bold tracking-widest text-white/50">
                {t.bottomLabel}
              </span>
            </motion.div>
          </div>

          {/* Bottom Detail */}
          <div className="relative z-10 mt-14 border-t border-white/10 pt-6 sm:mt-16">
            <p className="text-center text-[11px] font-semibold tracking-[0.16em] text-white/45 sm:text-xs">
              {t.footerNote}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
