"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Gem,
  ShieldCheck,
  Users,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "Why Uttara Sign",
    headingLine1: "Why Businesses",
    headingHighlight: "Choose Us.",
    description:
      "Great signage takes more than a good design. It requires thoughtful planning, quality execution, and an understanding of what makes every business unique.",
    highlightTitle: "Every Detail Matters",
    highlightSubtitle: "From the first idea to the final finish.",
    reasons: [
      {
        number: "01",
        title: "Creative Approach",
        description:
          "Thoughtful ideas and creative design that help your business make a strong visual impression.",
        icon: Lightbulb,
      },
      {
        number: "02",
        title: "Quality Craftsmanship",
        description:
          "Careful attention to materials, finishing, and details throughout every signage project.",
        icon: Gem,
      },
      {
        number: "03",
        title: "Reliable Solutions",
        description:
          "Practical signage solutions designed around your business needs and project requirements.",
        icon: ShieldCheck,
      },
      {
        number: "04",
        title: "Customer Focus",
        description:
          "We value clear communication and work to understand what matters most to every client.",
        icon: Users,
      },
      {
        number: "05",
        title: "Complete Support",
        description:
          "Support throughout the signage process, from initial ideas to production and installation.",
        icon: Wrench,
      },
    ],
  },
  বাংলা: {
    eyebrow: "কেন উত্তরা সাইন",
    headingLine1: "কেন ব্যবসাগুলো",
    headingHighlight: "আমাদের বেছে নেয়।",
    description:
      "একটি ভালো সাইনেজের জন্য শুধু সুন্দর ডিজাইনই যথেষ্ট নয়। প্রয়োজন সুচিন্তিত পরিকল্পনা, মানসম্মত বাস্তবায়ন এবং প্রতিটি ব্যবসাকে আলাদাভাবে বোঝার সক্ষমতা।",
    highlightTitle: "প্রতিটি খুঁটিনাটি গুরুত্বপূর্ণ",
    highlightSubtitle: "প্রথম ভাবনা থেকে চূড়ান্ত ফিনিশ পর্যন্ত।",
    reasons: [
      {
        number: "০১",
        title: "সৃজনশীল দৃষ্টিভঙ্গি",
        description:
          "ভাবনাপূর্ণ আইডিয়া ও সৃজনশীল ডিজাইন, যা আপনার ব্যবসাকে শক্তিশালী ভিজ্যুয়াল ইমপ্রেশন তৈরি করতে সাহায্য করে।",
        icon: Lightbulb,
      },
      {
        number: "০২",
        title: "মানসম্মত কারুশিল্প",
        description:
          "প্রতিটি সাইনেজ প্রজেক্টে ম্যাটেরিয়াল, ফিনিশিং ও খুঁটিনাটি কাজের প্রতি যত্নশীল মনোযোগ।",
        icon: Gem,
      },
      {
        number: "০৩",
        title: "নির্ভরযোগ্য সলিউশন",
        description:
          "আপনার ব্যবসার প্রয়োজন ও প্রজেক্টের চাহিদা অনুযায়ী তৈরি কার্যকর সাইনেজ সমাধান।",
        icon: ShieldCheck,
      },
      {
        number: "০৪",
        title: "ক্লায়েন্টকে অগ্রাধিকার",
        description:
          "আমরা স্পষ্ট যোগাযোগকে গুরুত্ব দিই এবং প্রতিটি ক্লায়েন্টের জন্য কী সবচেয়ে গুরুত্বপূর্ণ তা বুঝতে কাজ করি।",
        icon: Users,
      },
      {
        number: "০৫",
        title: "সম্পূর্ণ সাপোর্ট",
        description:
          "প্রাথমিক আইডিয়া থেকে শুরু করে প্রোডাকশন ও ইনস্টলেশন—পুরো সাইনেজ প্রক্রিয়ায় পাশে থাকা।",
        icon: Wrench,
      },
    ],
  },
};

export default function WhyChooseUs() {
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
    <section
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left Content */}
          <motion.div
            key={`left-${lang}`}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32 lg:h-fit"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#E63946]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="max-w-lg text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl lg:text-[46px]">
              {t.headingLine1}
              <span className="mt-1.5 block text-[#E63946]">
                {t.headingHighlight}
              </span>
            </h2>

            <p
              className="mt-6 max-w-md text-sm leading-7 sm:text-base sm:leading-8"
              style={{ color: "var(--muted)" }}
            >
              {t.description}
            </p>

            {/* Highlight */}
            <div
              className="mt-9 flex max-w-sm items-center gap-4 rounded-2xl border p-5"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/10 text-[#E63946]">
                <Gem size={23} />
              </div>

              <div>
                <p className="text-sm font-bold">{t.highlightTitle}</p>
                <p
                  className="mt-1 text-xs leading-5"
                  style={{ color: "var(--muted)" }}
                >
                  {t.highlightSubtitle}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Feature List */}
          <div className="space-y-0">
            {t.reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <motion.div
                  key={`${lang}-${reason.number}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="group border-b py-7 first:border-t sm:py-9"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-start gap-5 sm:gap-7">
                    {/* Number */}
                    <span
                      className="pt-1 text-xs font-bold tracking-wider"
                      style={{ color: "var(--muted)" }}
                    >
                      {reason.number}
                    </span>

                    {/* Icon */}
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:border-[#E63946] group-hover:bg-[#E63946] group-hover:text-white"
                      style={{
                        borderColor: "var(--border)",
                        color: "#E63946",
                      }}
                    >
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    {/* Text */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold transition-colors duration-300 group-hover:text-[#E63946] sm:text-xl">
                        {reason.title}
                      </h3>

                      <p
                        className="mt-3 max-w-lg text-sm leading-7 sm:text-base"
                        style={{ color: "var(--muted)" }}
                      >
                        {reason.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div
                      className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45 group-hover:border-[#E63946] group-hover:bg-[#E63946] group-hover:text-white sm:flex"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}