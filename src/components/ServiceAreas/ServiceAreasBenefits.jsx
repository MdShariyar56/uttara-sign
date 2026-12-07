
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Target,
  Layers3,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const benefitItems = [
  {
    number: "01",
    icon: Lightbulb,
    title: {
      EN: "Thoughtful Planning",
      বাংলা: "পরিকল্পিত চিন্তাভাবনা",
    },
    description: {
      EN: "We consider your business, location and project goals before exploring the right signage solution.",
      বাংলা:
        "সঠিক সাইনেজ সমাধান খুঁজে পেতে আপনার ব্যবসা, লোকেশন এবং প্রজেক্টের লক্ষ্য বিবেচনা করি।",
    },
  },
  {
    number: "02",
    icon: Target,
    title: {
      EN: "Project-Focused Approach",
      বাংলা: "প্রজেক্টভিত্তিক পরিকল্পনা",
    },
    description: {
      EN: "Every project has its own needs. We focus on understanding your requirements before moving forward.",
      বাংলা:
        "প্রতিটি প্রজেক্টের প্রয়োজন আলাদা। কাজ শুরুর আগে আপনার প্রয়োজন ভালোভাবে বোঝার ওপর গুরুত্ব দিই।",
    },
  },
  {
    number: "03",
    icon: Layers3,
    title: {
      EN: "Suitable Solutions",
      বাংলা: "উপযুক্ত সমাধান",
    },
    description: {
      EN: "Explore signage ideas based on your preferred style, materials and project requirements.",
      বাংলা:
        "আপনার পছন্দের ডিজাইন, উপকরণ এবং প্রজেক্টের প্রয়োজন অনুযায়ী সাইনেজ আইডিয়া নিয়ে আলোচনা করুন।",
    },
  },
  {
    number: "04",
    icon: Wrench,
    title: {
      EN: "Clear Communication",
      বাংলা: "স্পষ্ট যোগাযোগ",
    },
    description: {
      EN: "Stay informed about project discussions, requirements and the next steps throughout the process.",
      বাংলা:
        "প্রজেক্টের আলোচনা, প্রয়োজনীয় তথ্য এবং পরবর্তী ধাপ সম্পর্কে পরিষ্কার ধারণা রাখুন।",
    },
  },
];

const content = {
  EN: {
    eyebrow: "WHY WORK WITH US",
    heading: "A Better Experience Starts With Understanding.",
    description:
      "A successful signage project begins with the right conversation. We focus on understanding your goals, exploring suitable ideas and keeping communication clear.",
    bottomLabel: "YOUR PROJECT MATTERS",
    bottomText:
      "Let's understand your requirements and explore the right direction together.",
  },

  বাংলা: {
    eyebrow: "কেন আমাদের সঙ্গে কাজ করবেন",
    heading: "বোঝাপড়া থেকেই শুরু হয় ভালো অভিজ্ঞতা।",
    description:
      "একটি ভালো সাইনেজ প্রজেক্টের শুরু হয় সঠিক আলোচনা দিয়ে। আপনার লক্ষ্য বোঝা, উপযুক্ত আইডিয়া খুঁজে বের করা এবং পরিষ্কার যোগাযোগ বজায় রাখাই আমাদের গুরুত্ব।",
    bottomLabel: "আপনার প্রজেক্ট আমাদের কাছে গুরুত্বপূর্ণ",
    bottomText:
      "চলুন আপনার প্রয়োজন বুঝে একসঙ্গে সঠিক সমাধানের দিকে এগিয়ে যাই।",
  },
};

export default function ServiceAreasBenefits() {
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

    window.addEventListener(
      "uttara-language-change",
      handleLangChange
    );

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        handleLangChange
      );

      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const t = content[lang] || content.EN;

  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[var(--brand)] opacity-[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Benefit Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefitItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={`${lang}-${item.number}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)] sm:p-7"
              >
                {/* Number & Icon */}
                <div className="flex items-start justify-between">
                  <span className="text-xs font-bold tracking-widest text-[var(--muted)]">
                    {item.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)] transition-all duration-500 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                </div>

                {/* Content */}
                <div className="mt-auto pt-10">
                  <h3 className="text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title[lang] || item.title.EN}
                  </h3>

                  <p className="mt-3 min-h-[112px] text-sm leading-7 text-[var(--muted)]">
                    {item.description[lang] || item.description.EN}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)]">
              {t.bottomLabel}
            </span>

            <p className="mt-2 text-lg font-semibold text-[var(--foreground)] sm:text-xl">
              {t.bottomText}
            </p>
          </div>

          <ArrowUpRight
            size={28}
            className="text-[var(--brand)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
