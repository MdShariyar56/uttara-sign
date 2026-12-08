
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

const content = {
  EN: {
    badge: "LET'S BUILD SOMETHING REMARKABLE",
    headingLine1: "Make Your",
    headingLine2: "Storefront Stand Out.",
    description:
      "Ready to give your business a more distinctive presence? Let's discuss your shopfront signage ideas and create something that represents your brand.",
    primaryButton: "Get a Free Quote",
    secondaryButton: "Explore Our Services",
    note: "Have a project in mind? Let's talk.",
    circleText: "YOUR BRAND",
  },

  বাংলা: {
    badge: "চলুন তৈরি করি অসাধারণ কিছু",
    headingLine1: "আপনার স্টোরফ্রন্টকে",
    headingLine2: "করে তুলুন আকর্ষণীয়।",
    description:
      "আপনার ব্যবসাকে আরও আলাদা পরিচিতি দিতে চান? আপনার Shopfront Signage-এর ধারণা নিয়ে আলোচনা করি এবং ব্র্যান্ডের উপযোগী ডিজাইন তৈরি করি।",
    primaryButton: "ফ্রি কোটেশন নিন",
    secondaryButton: "আমাদের সার্ভিস দেখুন",
    note: "কোনো প্রজেক্টের পরিকল্পনা আছে? কথা বলুন।",
    circleText: "আপনার ব্র্যান্ড",
  },
};

export default function ShopfrontSignageCTA() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const saved = localStorage.getItem("uttara-language");
      setLanguage(saved === "বাংলা" ? "বাংলা" : "EN");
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
    <section className="bg-[var(--background)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-[#1D1D1D] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">

          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-[400px] w-[400px] rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-2 -top-8 h-[200px] w-[200px] rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#E63946]/20 blur-[100px]" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.4fr_0.6fr]">

            {/* Left Content */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2"
              >
                <span className="h-2 w-2 rounded-full bg-[#E63946]" />

                <span className="text-[10px] font-semibold tracking-[0.14em] text-white/80 sm:text-[11px]">
                  {t.badge}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                {t.headingLine1}
                <br />
                <span className="text-[#E63946]">{t.headingLine2}</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-[15px] sm:leading-8"
              >
                {t.description}
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              >
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#E63946] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d52f3d] sm:text-sm"
                >
                  {t.primaryButton}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/10 sm:text-sm"
                >
                  {t.secondaryButton}

                  <MoveUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </motion.div>

              {/* Bottom Note */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-9 flex items-center gap-2 text-xs text-white/50"
              >
                <MessageCircle size={15} className="text-[#E63946]" />
                <span>{t.note}</span>
              </motion.div>
            </div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto hidden h-[300px] w-[300px] items-center justify-center lg:flex"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border border-dashed border-white/20"
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 45,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-7 rounded-full border border-white/10"
              />

              <div className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border border-[#E63946]/40 bg-white/[0.04] shadow-[0_0_80px_rgba(230,57,70,0.12)] backdrop-blur-sm">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#E63946] shadow-2xl shadow-red-500/20 xl:h-32 xl:w-32">
                <MessageCircle
                  size={48}
                  strokeWidth={1.3}
                  className="text-white"
                />
              </div>
                              
                

                
              </div>

              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-3 top-10 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-[#E63946] backdrop-blur-md"
              >
                <ArrowUpRight size={23} />
              </motion.div>

              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-8 left-0 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-white backdrop-blur-md"
              >
                <Sparkles size={21} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
