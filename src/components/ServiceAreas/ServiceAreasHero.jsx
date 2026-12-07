
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Navigation,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "OUR SERVICE AREAS",
    headingLine1: "Bringing Your",
    headingHighlight: "Brand Into View.",
    description:
      "From local businesses to growing brands, we help bring ideas to life through creative signage solutions. Explore our service coverage and connect with our team for your next project.",
    primaryCta: "Explore Coverage",
    secondaryCta: "Get a Quote",
    locationLabel: "BASED IN DHAKA",
    locationTitle: "Uttara, Dhaka",
    locationDescription:
      "Connect with our team to discuss service availability for your location.",
    bottomLabel: "LOCAL EXPERTISE. CREATIVE SIGNAGE.",
    scrollText: "DISCOVER OUR COVERAGE",
  },

  বাংলা: {
    badge: "আমাদের সার্ভিস এরিয়াসমূহ",
    headingLine1: "আপনার ব্র্যান্ডকে",
    headingHighlight: "পৌঁছে দিই সবার নজরে।",
    description:
      "স্থানীয় ব্যবসা থেকে শুরু করে ক্রমবর্ধমান ব্র্যান্ড—সৃজনশীল সাইনেজ সলিউশনের মাধ্যমে আপনার ভাবনাকে বাস্তবে রূপ দিতে আমরা কাজ করি। আমাদের সার্ভিস এরিয়া সম্পর্কে জানুন এবং আপনার পরবর্তী প্রজেক্ট নিয়ে যোগাযোগ করুন।",
    primaryCta: "সার্ভিস এরিয়া দেখুন",
    secondaryCta: "কোটেশন নিন",
    locationLabel: "ঢাকাভিত্তিক",
    locationTitle: "উত্তরা, ঢাকা",
    locationDescription:
      "আপনার এলাকায় আমাদের সার্ভিস পাওয়া যাবে কি না, তা জানতে আমাদের টিমের সাথে যোগাযোগ করুন।",
    bottomLabel: "স্থানীয় অভিজ্ঞতা। সৃজনশীল সাইনেজ।",
    scrollText: "আমাদের সার্ভিস এরিয়া দেখুন",
  },
};

export default function ServiceAreasHero() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left Content */}
          <div className="relative z-10">
            <motion.div
              key={`badge-${lang}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2"
            >
              <MapPin size={14} className="text-[#E63946]" />

              <span className="text-[11px] font-bold tracking-[0.18em] text-[var(--foreground)] sm:text-xs">
                {t.badge}
              </span>
            </motion.div>

            <motion.h1
              key={`heading-${lang}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              {t.headingLine1}

              <span className="mt-2 block text-[#E63946]">
                {t.headingHighlight}
              </span>
            </motion.h1>

            <motion.p
              key={`description-${lang}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-7 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8"
            >
              {t.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="#service-coverage"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d72e3b] hover:shadow-xl hover:shadow-red-500/20"
              >
                <span>{t.primaryCta}</span>

                <ArrowDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </Link>

              <Link
                href="/get-a-quote"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 py-4 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E63946] hover:text-[#E63946]"
              >
                <span>{t.secondaryCta}</span>

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-12 flex items-center gap-3"
            >
              <div className="h-px w-10 bg-[#E63946]" />

              <span className="text-[10px] font-bold tracking-[0.18em] text-[var(--muted)] sm:text-xs">
                {t.bottomLabel}
              </span>
            </motion.div>
          </div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[500px]"
          >
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              {/* Decorative Grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.045]"
                style={{
                  backgroundImage:
                    "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {/* Decorative Circles */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#E63946]/20" />
              <div className="pointer-events-none absolute -right-5 -top-5 h-44 w-44 rounded-full border border-[#E63946]/15" />

              {/* Visual Content */}
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E63946] text-white">
                      <Navigation size={17} />
                    </div>

                    <span className="text-xs font-bold tracking-widest text-[var(--foreground)]">
                      UTTARA SIGN
                    </span>
                  </div>

                  <Sparkles size={18} className="text-[#E63946]" />
                </div>

                {/* Abstract Location Graphic */}
                <div className="relative flex flex-1 items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.7, 0.35] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute h-64 w-64 rounded-full border border-[#E63946]/30"
                  />

                  <div className="absolute h-48 w-48 rounded-full border border-[#E63946]/25" />
                  <div className="absolute h-32 w-32 rounded-full border border-[#E63946]/20" />

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#E63946] shadow-2xl shadow-red-500/25 sm:h-28 sm:w-28">
                    <MapPin
                      size={43}
                      strokeWidth={1.5}
                      className="text-white"
                    />
                  </div>

                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute right-2 top-10 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 shadow-xl sm:right-7"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#E63946]" />
                      <span className="text-[10px] font-bold tracking-wider text-[var(--foreground)]">
                        DHAKA
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute bottom-8 left-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 shadow-xl sm:left-6"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-[#E63946]" />

                      <span className="text-[10px] font-bold tracking-wider text-[var(--foreground)]">
                        UTTARA
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Location Card */}
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 sm:p-6">
                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#E63946]">
                    {t.locationLabel}
                  </span>

                  <h3 className="mt-2 text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                    {t.locationTitle}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                    {t.locationDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Accent */}
            <div className="absolute -bottom-5 -right-3 -z-10 h-32 w-32 rounded-full bg-[#E63946]/10 blur-3xl sm:-right-6" />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 flex items-center justify-center gap-3"
        >
          <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--muted)]">
            {t.scrollText}
          </span>

          <ArrowDown size={14} className="animate-bounce text-[#E63946]" />
        </motion.div>
      </div>
    </section>
  );
}
