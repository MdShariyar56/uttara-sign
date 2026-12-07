
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  PencilRuler,
  Layers3,
  Factory,
  Truck,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "HOW WE WORK",
    heading: "From First Idea to Final Installation",
    description:
      "A clear and organized approach helps turn your acrylic signage idea into a finished result.",
    steps: [
      {
        title: "Initial Discussion",
        description:
          "We discuss your requirements, preferred design, placement, and project goals.",
      },
      {
        title: "Design & Planning",
        description:
          "The design, dimensions, layout, and overall appearance are planned around your needs.",
      },
      {
        title: "Material Selection",
        description:
          "Suitable acrylic materials, colors, thickness, and finishing options are considered.",
      },
      {
        title: "Production",
        description:
          "The approved design moves into production with attention to its details and finish.",
      },
      {
        title: "Delivery & Installation",
        description:
          "The completed signage is prepared for delivery and installation according to the project scope.",
      },
    ],
    bottomLabel: "OUR APPROACH",
    bottomHeading: "Every Step Has a Purpose",
    bottomDescription:
      "We focus on understanding the requirements, planning carefully, and maintaining attention to detail throughout the project.",
  },

  বাংলা: {
    eyebrow: "আমাদের কাজের পদ্ধতি",
    heading: "প্রথম ধারণা থেকে চূড়ান্ত ইনস্টলেশন",
    description:
      "একটি পরিষ্কার ও পরিকল্পিত প্রক্রিয়ার মাধ্যমে আপনার অ্যাক্রিলিক সাইনেজের ধারণাকে বাস্তব রূপ দেওয়া হয়।",
    steps: [
      {
        title: "প্রাথমিক আলোচনা",
        description:
          "আপনার প্রয়োজন, পছন্দের ডিজাইন, স্থাপনের জায়গা এবং প্রজেক্টের লক্ষ্য নিয়ে আলোচনা করা হয়।",
      },
      {
        title: "ডিজাইন ও পরিকল্পনা",
        description:
          "আপনার প্রয়োজন অনুযায়ী ডিজাইন, মাপ, লেআউট এবং সামগ্রিক লুক পরিকল্পনা করা হয়।",
      },
      {
        title: "ম্যাটেরিয়াল নির্বাচন",
        description:
          "উপযুক্ত অ্যাক্রিলিক ম্যাটেরিয়াল, রং, পুরুত্ব এবং ফিনিশিং অপশন বিবেচনা করা হয়।",
      },
      {
        title: "প্রোডাকশন",
        description:
          "অনুমোদিত ডিজাইন অনুযায়ী প্রয়োজনীয় ডিটেইল ও ফিনিশিংয়ের দিকে নজর রেখে কাজ করা হয়।",
      },
      {
        title: "ডেলিভারি ও ইনস্টলেশন",
        description:
          "প্রজেক্টের পরিধি অনুযায়ী তৈরি সাইনেজ ডেলিভারি এবং ইনস্টলেশনের জন্য প্রস্তুত করা হয়।",
      },
    ],
    bottomLabel: "আমাদের কাজের ধরন",
    bottomHeading: "প্রতিটি ধাপই গুরুত্বপূর্ণ",
    bottomDescription:
      "প্রজেক্টের প্রয়োজন বোঝা, সঠিক পরিকল্পনা এবং প্রতিটি ধাপে যত্নসহকারে কাজ করার ওপর আমরা গুরুত্ব দিই।",
  },
};

const stepIcons = [
  MessageCircle,
  PencilRuler,
  Layers3,
  Factory,
  Truck,
];

export default function AcrylicSignageProcess() {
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
    <section className="bg-[var(--background)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Process Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.steps.map((step, index) => {
            const Icon = stepIcons[index];

            return (
              <motion.article
                key={`${lang}-${index}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/5 sm:p-6"
              >
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-colors duration-300">
                  <Icon size={22} strokeWidth={1.7} />
                </div>

                {/* Step Title */}
                <h3 className="mt-7 text-base font-bold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-lg">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {step.description}
                </p>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />

                {/* Arrow */}
                <div className="absolute right-6 top-6 text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]">
                  <ArrowUpRight size={18} />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Information */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9"
        >
          <span className="text-[10px] font-semibold tracking-[0.17em] text-[var(--brand)] sm:text-[11px]">
            {t.bottomLabel}
          </span>

          <h3 className="mt-3 text-xl font-bold text-[var(--foreground)] sm:text-2xl">
            {t.bottomHeading}
          </h3>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.bottomDescription}
          </p>
        </motion.div>

      </div>
    </section>
  );
}
