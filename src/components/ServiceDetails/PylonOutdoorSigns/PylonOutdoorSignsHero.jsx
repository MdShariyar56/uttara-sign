
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MoveUpRight,
  MapPin,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "PYLON & OUTDOOR SIGNAGE",
    headingLine1: "Make Your Brand",
    headingLine2: "Stand Tall.",
    description:
      "Create a strong visual presence with distinctive pylon signs and outdoor signage designed to make your business easier to notice.",
    primaryButton: "Request a Quote",
    secondaryButton: "Explore Solutions",
    scrollText: "DISCOVER OUTDOOR SIGNAGE",
    visualLabel: "BUILT TO BE SEEN",
  },

  "বাংলা": {
    badge: "পাইলন ও আউটডোর সাইনেজ",
    headingLine1: "আপনার ব্র্যান্ডকে",
    headingLine2: "দিন আলাদা পরিচয়।",
    description:
      "স্বতন্ত্র পাইলন সাইন ও আকর্ষণীয় আউটডোর সাইনেজের মাধ্যমে আপনার ব্যবসার পরিচিতি ও দৃশ্যমানতা আরও বাড়িয়ে তুলুন।",
    primaryButton: "কোটেশন নিন",
    secondaryButton: "সমাধানগুলো দেখুন",
    scrollText: "আউটডোর সাইনেজ সম্পর্কে জানুন",
    visualLabel: "দূর থেকেও দৃশ্যমান",
  },
};

export default function PylonOutdoorSignsHero() {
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
    <section className="relative isolate min-h-[650px] overflow-hidden bg-[#151515] text-white sm:min-h-[700px] lg:min-h-[760px]">
      {/* Background Image */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90"
          alt="Modern commercial building with outdoor architectural signage"
          className="h-full w-full object-cover"
          fetchPriority="high"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#111111]/95 via-[#111111]/80 to-[#111111]/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#111111]/70 via-transparent to-[#111111]/20" />

      {/* Decorative Glow */}
      <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-96 w-96 rounded-full bg-[#E63946]/15 blur-[120px]" />

      <div className="mx-auto flex min-h-[650px] max-w-7xl items-center px-5 py-24 sm:min-h-[700px] sm:px-8 lg:min-h-[760px]">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1fr_300px]">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.07] px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E63946] shadow-[0_0_12px_#E63946]" />

              <span className="text-[10px] font-bold tracking-[0.18em] text-white/80 sm:text-[11px]">
                {t.badge}
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              {t.headingLine1}
              <br />
              <span className="text-[#E63946]">
                {t.headingLine2}
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-7 text-white/70 sm:text-[15px] sm:leading-8">
              {t.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d92f3c] hover:shadow-[0_12px_35px_rgba(230,57,70,0.3)] sm:text-sm"
              >
                {t.primaryButton}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="#pylon-outdoor-details"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/25 bg-white/[0.05] px-7 py-3.5 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-white/10 sm:text-sm"
              >
                {t.secondaryButton}

                <MoveUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* Bottom Label */}
            <div className="mt-14 flex items-center gap-3">
              <span className="h-px w-10 bg-[#E63946]" />

              <span className="text-[9px] font-semibold tracking-[0.2em] text-white/55 sm:text-[10px]">
                {t.scrollText}
              </span>
            </div>
          </motion.div>

          {/* Side Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden h-[340px] items-center justify-center lg:flex"
          >
            <div className="absolute h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute h-48 w-48 rounded-full border border-white/10" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-72 w-72 rounded-full border border-dashed border-[#E63946]/30"
            />

            <div className="relative flex h-48 w-36 flex-col items-center justify-center rounded-xl border border-white/20 bg-white/[0.08] shadow-2xl backdrop-blur-xl">
              <div className="absolute inset-x-3 top-3 h-1 rounded-full bg-[#E63946]" />

              <MapPin size={34} className="mb-4 text-[#E63946]" />

              <span className="text-center text-xs font-bold tracking-[0.12em] text-white">
                UTTARA
                <br />
                <span className="text-[#E63946]">SIGN</span>
              </span>

              <div className="absolute bottom-3 h-1 w-12 rounded-full bg-white/20" />
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-0 top-8 flex items-center gap-2 rounded-full border border-white/15 bg-[#202020]/80 px-4 py-3 backdrop-blur-md"
            >
              <Sparkles size={15} className="text-[#E63946]" />

              <span className="text-[9px] font-semibold tracking-wider text-white/80">
                {t.visualLabel}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
