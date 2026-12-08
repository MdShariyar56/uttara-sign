
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MoveUpRight,
  Sparkles,
  Printer,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "LET'S MAKE YOUR BRAND VISIBLE",
    headingLine1: "Have a Printing",
    headingLine2: "Project in Mind?",
    description:
      "From eye-catching banners to creative print graphics, let's create something that gets your brand noticed.",
    primaryButton: "Request a Quote",
    secondaryButton: "Explore Services",
    bottomText: "LET'S BRING YOUR IDEAS TO PRINT",
    circleText: "CREATIVE PRINTING",
  },

  "বাংলা": {
    badge: "আপনার ব্র্যান্ডকে তুলে ধরুন সবার সামনে",
    headingLine1: "প্রিন্টিং নিয়ে",
    headingLine2: "কোনো পরিকল্পনা আছে?",
    description:
      "আকর্ষণীয় ব্যানার থেকে শুরু করে সৃজনশীল প্রিন্ট গ্রাফিক্স—আপনার ব্র্যান্ডকে সবার নজরে আনতে চলুন তৈরি করি দারুণ কিছু।",
    primaryButton: "কোটেশন নিন",
    secondaryButton: "সার্ভিস দেখুন",
    bottomText: "আপনার আইডিয়াকে বাস্তবে রূপ দিন",
    circleText: "ক্রিয়েটিভ প্রিন্টিং",
  },
};

export default function DigitalPrintingBannersCTA() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative isolate overflow-hidden rounded-[28px] bg-[#171717] px-6 py-14 text-white sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Background Decorations */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -right-28 -top-32 h-96 w-96 rounded-full bg-[#E63946]/20 blur-[100px]" />
            <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#E63946]/10 blur-[90px]" />

            <div className="absolute right-0 top-0 h-full w-1/2 opacity-[0.07]">
              <div className="absolute right-10 top-10 h-72 w-72 rounded-full border border-white" />
              <div className="absolute right-24 top-24 h-44 w-44 rounded-full border border-white" />
              <div className="absolute bottom-10 right-20 h-52 w-52 rotate-45 border border-white" />
            </div>

            <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:55px_55px]" />
          </div>

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_280px]">
            {/* Content */}
            <div className="max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2">
                <Sparkles size={14} className="text-[#E63946]" />

                <span className="text-[10px] font-bold tracking-[0.17em] text-white/75 sm:text-[11px]">
                  {t.badge}
                </span>
              </div>

              <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.headingLine1}
                <br />
                <span className="text-[#E63946]">
                  {t.headingLine2}
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-[15px]">
                {t.description}
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d92f3c] hover:shadow-[0_12px_35px_rgba(230,57,70,0.25)] sm:text-sm"
                >
                  {t.primaryButton}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:border-white/50 hover:bg-white/[0.07] sm:text-sm"
                >
                  {t.secondaryButton}

                  <MoveUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <span className="h-px w-10 bg-[#E63946]" />

                <span className="text-[9px] font-semibold tracking-[0.2em] text-white/45 sm:text-[10px]">
                  {t.bottomText}
                </span>
              </div>
            </div>

            {/* Animated Visual */}
            <div className="relative mx-auto flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-2 rounded-full border border-dashed border-white/20"
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 28,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-8 rounded-full border border-[#E63946]/40"
              />

              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex h-36 w-36 items-center justify-center rounded-full bg-[#E63946] shadow-[0_0_70px_rgba(230,57,70,0.3)] sm:h-40 sm:w-40"
              >
                <Printer
                  size={54}
                  strokeWidth={1.2}
                  className="text-white"
                />
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-1 top-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#242424] text-[#E63946] shadow-xl"
              >
                <Sparkles size={20} />
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-1 left-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#242424] text-white shadow-xl"
              >
                <ArrowUpRight size={21} />
              </motion.div>

              <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold tracking-[0.2em] text-white/45">
                {t.circleText}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
