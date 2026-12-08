
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MoveUpRight, Sparkles } from "lucide-react";

const content = {
  EN: {
    badge: "SHOPFRONT SIGNAGE SOLUTIONS",
    heading: "Make Your Storefront Impossible to Ignore.",
    description:
      "Create a memorable first impression with thoughtfully designed shopfront signage. Give your business a clear identity that attracts attention and makes your brand easier to recognize.",
    primary: "Get a Free Quote",
    secondary: "Explore Solutions",
    visualLabel: "YOUR BRAND",
    visualSub: "A better first impression starts here.",
  },
  বাংলা: {
    badge: "শপফ্রন্ট সাইনেজ সলিউশন",
    heading: "আপনার দোকানকে করে তুলুন সবার নজরকাড়া।",
    description:
      "আকর্ষণীয় শপফ্রন্ট সাইনেজের মাধ্যমে তৈরি করুন স্মরণীয় প্রথম অভিজ্ঞতা। আপনার ব্যবসাকে দিন একটি স্পষ্ট পরিচয়, যা মানুষের দৃষ্টি আকর্ষণ করবে।",
    primary: "ফ্রি কোটেশন নিন",
    secondary: "সমাধানগুলো দেখুন",
    visualLabel: "আপনার ব্র্যান্ড",
    visualSub: "একটি সুন্দর প্রথম পরিচয় এখান থেকেই শুরু।",
  },
};

export default function ShopfrontSignageHero() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-24">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[var(--brand)]/[0.06] blur-[100px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.15em] text-[var(--muted)] sm:text-[11px]">
              {t.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="max-w-2xl text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            {t.heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8"
          >
            {t.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/get-a-quote"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#cf2937] sm:text-sm"
            >
              {t.primary}
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <a
              href="#shopfront-signage-details"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 py-3.5 text-xs font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)] sm:text-sm"
            >
              {t.secondary}
              <MoveUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="relative min-h-[350px] overflow-hidden rounded-3xl bg-[#242424] sm:min-h-[440px]">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=90"
              alt="Modern retail shopfront interior"
              className="absolute inset-0 h-full w-full object-cover opacity-80"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10" />

            <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 backdrop-blur-md">
              <Sparkles size={14} className="text-[#E63946]" />
              <span className="text-[10px] font-semibold tracking-[0.13em] text-white">
                SHOPFRONT DESIGN
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-[2px] w-7 bg-[#E63946]" />
                <span className="text-[10px] font-semibold tracking-[0.16em] text-white/70">
                  {t.visualLabel}
                </span>
              </div>

              <h2 className="max-w-md text-2xl font-bold leading-tight text-white sm:text-3xl">
                {t.visualSub}
              </h2>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-7 right-7 hidden h-14 w-14 items-center justify-center rounded-full bg-[#E63946] text-white shadow-xl sm:flex"
            >
              <ArrowUpRight size={23} />
            </motion.div>
          </div>

          <div className="absolute -bottom-4 -left-4 -z-10 h-32 w-32 rounded-3xl border border-[var(--brand)]/30" />
        </motion.div>
      </div>
    </section>
  );
}
