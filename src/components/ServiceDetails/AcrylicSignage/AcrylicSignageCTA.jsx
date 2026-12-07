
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
    badge: "LET'S CREATE SOMETHING REMARKABLE",
    heading: "Ready to Give Your Brand a New Identity?",
    description:
      "From elegant acrylic lettering to custom brand displays, let's create signage that reflects your business and makes your space stand out.",
    primaryButton: "Get a Free Quote",
    secondaryButton: "Contact Our Team",
    bottomText: "LET'S BRING YOUR ACRYLIC SIGNAGE IDEA TO LIFE",
    sideText: "DESIGNED TO MAKE AN IMPRESSION",
  },

  বাংলা: {
    badge: "চলুন তৈরি করি অসাধারণ কিছু",
    heading: "আপনার ব্র্যান্ডকে নতুন পরিচয় দিতে প্রস্তুত?",
    description:
      "আকর্ষণীয় অ্যাক্রিলিক লেটার থেকে শুরু করে কাস্টম ব্র্যান্ড ডিসপ্লে—আপনার ব্যবসার পরিচয় তুলে ধরতে এবং জায়গাটিকে আলাদা করে তুলতে চলুন তৈরি করি উপযুক্ত সাইনেজ।",
    primaryButton: "ফ্রি কোটেশন নিন",
    secondaryButton: "যোগাযোগ করুন",
    bottomText: "চলুন আপনার অ্যাক্রিলিক সাইনেজের ধারণাকে বাস্তব করি",
    sideText: "আকর্ষণীয় ডিজাইনের নতুন পরিচয়",
  },
};

export default function AcrylicSignageCTA() {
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
    <section className="bg-[var(--background)] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-[#1D1D1D] px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16"
        >
          {/* Decorative Rings */}
          <div className="pointer-events-none absolute -right-24 -top-36 h-[430px] w-[430px] rounded-full border border-white/[0.06]" />

          <div className="pointer-events-none absolute -right-12 -top-24 h-[330px] w-[330px] rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute right-8 top-[-45px] h-[230px] w-[230px] rounded-full border border-white/[0.08]" />

          {/* Red Glow */}
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-[#E63946]/20 blur-[100px]" />

          {/* Content */}
          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_0.55fr]">

            {/* Left Content */}
            <div className="max-w-2xl">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E63946]/30 bg-[#E63946]/10 px-4 py-2">
                <Sparkles size={13} className="text-[#E63946]" />

                <span className="text-[9px] font-semibold tracking-[0.15em] text-white/80 sm:text-[10px]">
                  {t.badge}
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-7 text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.heading}
              </h2>

              {/* Description */}
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-[15px] sm:leading-8">
                {t.description}
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-3">

                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#E63946] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
                >
                  {t.primaryButton}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:border-white/50 hover:bg-white/5 sm:text-sm"
                >
                  <MessageCircle size={16} />

                  {t.secondaryButton}

                  <MoveUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

              </div>
            </div>

            {/* Right Decorative Element */}
            <div className="relative hidden items-center justify-center lg:flex">

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/10"
              >
                <div className="absolute inset-5 rounded-full border border-dashed border-white/15" />

                <div className="absolute inset-10 rounded-full border border-[#E63946]/30" />

               <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#E63946] shadow-2xl shadow-red-500/20 xl:h-32 xl:w-32">
                <MessageCircle
                  size={48}
                  strokeWidth={1.3}
                  className="text-white"
                />
              </div>

                <div className="absolute left-8 top-10 h-3 w-3 rounded-full bg-[#E63946]" />

                <div className="absolute bottom-10 right-8 h-2.5 w-2.5 rounded-full bg-white/60" />
              </motion.div>

              <div className="absolute -bottom-5 rounded-full border border-white/10 bg-white/[0.05] px-5 py-2.5 backdrop-blur-md">
                <span className="text-[9px] font-semibold tracking-[0.15em] text-white/70">
                  {t.sideText}
                </span>
              </div>

            </div>

          </div>

          {/* Bottom Footer */}
          <div className="relative z-10 mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-[9px] font-medium tracking-[0.12em] text-white/40 sm:text-[10px]">
              {t.bottomText}
            </p>

            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />

              <span className="text-[9px] font-semibold tracking-[0.12em] text-white/50">
                UTTARA SIGN
              </span>
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
