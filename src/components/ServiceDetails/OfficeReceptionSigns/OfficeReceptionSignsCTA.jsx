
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
    badge: "LET'S CREATE YOUR WORKSPACE IDENTITY",
    heading: "Make Your Office Space Speak Your Brand.",
    description:
      "From reception logos to complete office signage, let's create a visual identity that makes your workspace feel professional and memorable.",
    primaryButton: "Start Your Project",
    secondaryButton: "Explore Our Services",
    bottomLabel: "YOUR BRAND. YOUR SPACE. YOUR IDENTITY.",
    sideLabel: "LET'S BUILD SOMETHING REMARKABLE",
  },

  "বাংলা": {
    badge: "আপনার কর্মক্ষেত্রের পরিচয় তৈরি করি",
    heading: "আপনার অফিসের প্রতিটি অংশে ফুটে উঠুক ব্র্যান্ডের পরিচয়।",
    description:
      "রিসেপশন লোগো থেকে সম্পূর্ণ অফিস সাইনেজ—আপনার কর্মক্ষেত্রকে আরও পেশাদার ও স্মরণীয় করে তুলতে তৈরি করি সুন্দর ভিজ্যুয়াল পরিচয়।",
    primaryButton: "প্রজেক্ট শুরু করুন",
    secondaryButton: "সার্ভিস দেখুন",
    bottomLabel: "আপনার ব্র্যান্ড। আপনার স্পেস। আপনার পরিচয়।",
    sideLabel: "চলুন তৈরি করি অসাধারণ কিছু",
  },
};

export default function OfficeReceptionSignsCTA() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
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

  const t = content[language];

  return (
    <section className="overflow-hidden bg-[var(--background)] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative isolate overflow-hidden rounded-[2rem] bg-[#1D1D1D] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-60 w-60 rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute -bottom-36 left-[35%] -z-10 h-80 w-80 rounded-full bg-[#E63946]/10 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-10">

            {/* Main Content */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[9px] font-bold tracking-[0.15em] text-white/75 sm:text-[10px]">
                <Sparkles size={13} className="text-[#E63946]" />
                {t.badge}
              </span>

              <h2 className="mt-7 text-3xl font-bold leading-[1.25] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.heading}
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-[15px] sm:leading-8">
                {t.description}
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-6 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#cf2e3b] sm:text-sm"
                >
                  {t.primaryButton}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#1D1D1D] sm:text-sm"
                >
                  {t.secondaryButton}

                  <MoveUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>

              {/* Bottom Label */}
              <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#E63946]">
                  <MessageCircle size={17} />
                </div>

                <span className="text-[9px] font-bold tracking-[0.13em] text-white/50 sm:text-[10px]">
                  {t.bottomLabel}
                </span>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative mx-auto flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56 lg:h-64 lg:w-64">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border border-dashed border-white/20"
              />

              <div className="absolute inset-5 rounded-full border border-white/10" />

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
                <MessageCircle
                  size={48}
                  strokeWidth={1.3}
                  className="text-white"
                />
              </div>

              
            </motion.div>

              <span className="absolute -right-1 top-8 h-3 w-3 rounded-full bg-[#E63946] shadow-[0_0_20px_#E63946]" />

              <span className="absolute bottom-7 left-1 h-2.5 w-2.5 rounded-full bg-white/70" />

              <div className="absolute -bottom-5 left-1/2 w-max -translate-x-1/2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 backdrop-blur-md">
                <span className="text-[9px] font-bold tracking-[0.13em] text-white/65 sm:text-[10px]">
                  {t.sideLabel}
                </span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
