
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
    badge: "LET'S CREATE SOMETHING DISTINCTIVE",
    heading: "Give Your Brand a Premium Metal Identity.",
    description:
      "Looking for elegant stainless steel lettering for your business? Let's discuss your ideas and explore a signage solution that reflects your brand.",
    primary: "Get a Free Quote",
    secondary: "Explore Our Services",
    footer: "Thoughtful design. Premium appearance. Lasting impression.",
    sideText: "PREMIUM",
  },
  "বাংলা": {
    badge: "চলুন তৈরি করি বিশেষ কিছু",
    heading: "আপনার ব্র্যান্ডে যোগ করুন প্রিমিয়াম পরিচিতি।",
    description:
      "আপনার ব্যবসার জন্য আকর্ষণীয় স্টেইনলেস স্টিল লেটার খুঁজছেন? আপনার পরিকল্পনা নিয়ে আলোচনা করি এবং ব্র্যান্ডের উপযোগী সাইনেজ সমাধান তৈরি করি।",
    primary: "ফ্রি কোটেশন নিন",
    secondary: "অন্যান্য সার্ভিস দেখুন",
    footer: "চিন্তাশীল ডিজাইন। প্রিমিয়াম লুক। দীর্ঘস্থায়ী পরিচিতি।",
    sideText: "প্রিমিয়াম",
  },
};

export default function StainlessSteelLettersCTA() {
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
    <section className="bg-[var(--background)] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative isolate overflow-hidden rounded-3xl bg-[#1D1D1D] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-0 -top-8 h-48 w-48 rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[#E63946]/15 blur-[90px]" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            {/* Left Content */}
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E63946]/30 bg-[#E63946]/10 px-4 py-2">
                <Sparkles size={14} className="text-[#E63946]" />
                <span className="text-[10px] font-semibold tracking-[0.15em] text-white/80 sm:text-[11px]">
                  {t.badge}
                </span>
              </div>

              <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.heading}
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-[15px] sm:leading-8">
                {t.description}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E63946] px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
                >
                  {t.primary}
                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10 sm:text-sm"
                >
                  {t.secondary}
                  <MoveUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden items-center justify-center lg:flex">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-72 w-72 rounded-full border border-dashed border-white/15"
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 45,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-56 w-56 rounded-full border border-white/10"
              />

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex h-40 w-40 flex-col items-center justify-center rounded-full border border-[#E63946]/40 bg-white/[0.05] shadow-[0_0_70px_rgba(230,57,70,0.12)] backdrop-blur-md"
              >
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E63946] text-white">
                  <MessageCircle size={27} />
                </div>

                <span className="text-[10px] font-bold tracking-[0.2em] text-white">
                  {t.sideText}
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0], rotate: [0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-2 top-12 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#E63946] backdrop-blur-md"
              >
                <Sparkles size={19} />
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, -10, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-10 left-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white backdrop-blur-md"
              >
                <ArrowUpRight size={19} />
              </motion.div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="relative z-10 mt-12 border-t border-white/10 pt-6">
            <p className="text-xs leading-6 text-white/45 sm:text-sm">
              {t.footer}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
