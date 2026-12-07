
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  MoveUpRight,
  Users,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "HAVE MORE QUESTIONS?",
    heading: "Let's Make Your Next Idea Happen.",
    description:
      "Not sure where to start? Our team is ready to discuss your ideas and help you find the right signage solution.",
    primaryButton: "Contact Our Team",
    secondaryButton: "Explore Services",
    sideText: "GOOD IDEAS START WITH A CONVERSATION",
    bottomText: "Have something in mind? We'd love to hear about it.",
  },

  বাংলা: {
    badge: "আরও কিছু জানতে চান?",
    heading: "চলুন বাস্তব করি আপনার পরবর্তী পরিকল্পনা।",
    description:
      "কোথা থেকে শুরু করবেন বুঝতে পারছেন না? আপনার আইডিয়া নিয়ে আলোচনা করতে এবং সঠিক সাইনেজ সমাধান খুঁজে পেতে আমাদের টিম প্রস্তুত।",
    primaryButton: "যোগাযোগ করুন",
    secondaryButton: "সার্ভিস দেখুন",
    sideText: "ভালো আইডিয়ার শুরু হয় একটি কথোপকথন থেকে",
    bottomText: "মনে কোনো পরিকল্পনা আছে? আমাদের সঙ্গে শেয়ার করুন।",
  },
};

export default function QuoteCTA() {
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
    <section className="relative overflow-hidden bg-[#1D1D1D] py-20 text-white sm:py-24 lg:py-28">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full border border-white/[0.07]" />

      <div className="pointer-events-none absolute -right-16 -top-24 h-[320px] w-[320px] rounded-full border border-white/[0.07]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#E63946]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.65fr] lg:gap-16">

          {/* Left Content */}
          <motion.div
            key={`content-${lang}`}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2">
              <Sparkles size={15} className="text-[#E63946]" />

              <span className="text-[10px] font-bold tracking-[0.18em] text-white/75 sm:text-xs">
                {t.badge}
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              {t.heading}
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
              {t.description}
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d52d3a] hover:shadow-xl hover:shadow-red-500/20"
              >
                {t.primaryButton}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#1D1D1D]"
              >
                {t.secondaryButton}

                <MoveUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </div>
          </motion.div>

          {/* Right Decorative Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 25 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.05] p-7 backdrop-blur-xl sm:p-9">

              {/* Top Label */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/50">
                  UTTARA SIGN
                </span>

                <span className="h-2.5 w-2.5 rounded-full bg-[#E63946] shadow-[0_0_15px_#E63946]" />
              </div>

              {/* Icon */}
              <div className="mt-12 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E63946] text-white shadow-lg shadow-red-500/20">
                <MessageCircle size={30} strokeWidth={1.7} />
              </div>

              {/* Text */}
              <h3 className="mt-8 text-2xl font-bold leading-snug sm:text-3xl">
                {t.sideText}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/50">
                {t.bottomText}
              </p>

              {/* Bottom Decoration */}
              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-xs font-semibold tracking-wider text-white/40">
                  LET'S TALK
                </span>

                <Link
                  href="/contact"
                  aria-label="Go to contact page"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-[#E63946] hover:bg-[#E63946]"
                >
                  <ArrowUpRight size={20} />
                </Link>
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
              className="absolute -right-4 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#292929] shadow-xl sm:-right-6"
            >
              <Users size={23} className="text-[#E63946]" />
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
