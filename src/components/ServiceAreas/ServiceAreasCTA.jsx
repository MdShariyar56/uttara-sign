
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
    badge: "LET'S WORK TOGETHER",
    heading: "Have a Project Outside Our Usual Area?",
    description:
      "Every great project starts with a conversation. Tell us where you're located and what you have in mind. Let's explore what's possible together.",
    primaryButton: "Discuss Your Project",
    secondaryButton: "Explore Services",
    bottomNote: "YOUR LOCATION. YOUR IDEA. LET'S MAKE IT HAPPEN.",
    floatingOne: "LET'S TALK",
    floatingTwo: "YOUR NEXT PROJECT",
  },

  বাংলা: {
    badge: "চলুন একসঙ্গে কাজ করি",
    heading: "আমাদের পরিচিত এলাকার বাইরে প্রজেক্ট আছে?",
    description:
      "প্রতিটি ভালো প্রজেক্টের শুরু হয় একটি কথোপকথন দিয়ে। আপনার লোকেশন এবং পরিকল্পনা আমাদের জানান। চলুন একসঙ্গে সম্ভাবনাগুলো খুঁজে দেখি।",
    primaryButton: "প্রজেক্ট নিয়ে আলোচনা করুন",
    secondaryButton: "সার্ভিস দেখুন",
    bottomNote: "আপনার লোকেশন। আপনার পরিকল্পনা। চলুন বাস্তবায়ন করি।",
    floatingOne: "কথা বলুন",
    floatingTwo: "আপনার পরবর্তী প্রজেক্ট",
  },
};

export default function ServiceAreasCTA() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLang(savedLang === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener(
      "uttara-language-change",
      updateLanguage
    );

    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        updateLanguage
      );

      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[lang] || content.EN;

  return (
    <section className="relative overflow-hidden bg-[#171717] py-20 sm:py-24 lg:py-28">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-white/[0.06]" />

      <div className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full border border-white/[0.07]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[var(--brand)] opacity-[0.10] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#202020] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">

          {/* Decorative Circle */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/[0.07]" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_280px]">

            {/* Main Content */}
            <motion.div
              key={`content-${lang}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand)]/30 bg-[var(--brand)]/10 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#ff6873] sm:text-xs">
                <Sparkles size={14} />
                {t.badge}
              </span>

              {/* Heading */}
              <h2 className="mt-7 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                {t.heading}
              </h2>

              {/* Description */}
              <p className="mt-6 max-w-2xl text-sm leading-8 text-white/55 sm:text-base">
                {t.description}
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[var(--brand)]/20"
                >
                  <MessageCircle size={18} />

                  {t.primaryButton}

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5"
                >
                  {t.secondaryButton}

                  <MoveUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto flex h-56 w-56 items-center justify-center lg:h-64 lg:w-64"
            >
              {/* Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border border-dashed border-white/20"
              />

              {/* Middle Ring */}
              <div className="absolute inset-7 rounded-full border border-white/10" />

              {/* Inner Circle */}
              <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[var(--brand)]/30 bg-[var(--brand)]/10 shadow-[0_0_60px_rgba(230,57,70,0.15)]">
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--brand)] text-white shadow-xl shadow-[var(--brand)]/30"
                >
                  <MessageCircle size={34} strokeWidth={1.5} />
                </motion.div>
              </div>

              {/* Floating Labels */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-5 top-9 rounded-full border border-white/10 bg-[#292929] px-4 py-2 text-[10px] font-bold tracking-widest text-white/80 shadow-xl"
              >
                {t.floatingOne}
              </motion.div>

              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-1 -left-8 rounded-full border border-white/10 bg-[#292929] px-4 py-2 text-[10px] font-bold tracking-widest text-white/80 shadow-xl"
              >
                {t.floatingTwo}
              </motion.div>
            </motion.div>

          </div>

          {/* Bottom Note */}
          <div className="relative z-10 mt-14 border-t border-white/10 pt-6">
            <p className="text-[10px] font-bold tracking-[0.18em] text-white/35 sm:text-xs">
              {t.bottomNote}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
