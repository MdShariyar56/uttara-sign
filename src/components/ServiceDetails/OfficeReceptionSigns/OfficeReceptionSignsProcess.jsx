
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
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "HOW WE WORK",
    heading: "From Initial Idea to Final Installation.",
    description:
      "A clear and organized process helps turn your office signage requirements into a design that fits your space and brand.",
    steps: [
      {
        title: "Initial Discussion",
        description:
          "We understand your requirements, preferred style, location, and the purpose of your signage.",
        label: "UNDERSTAND",
      },
      {
        title: "Design & Planning",
        description:
          "The design, dimensions, layout, and visual direction are planned around your workspace.",
        label: "PLAN",
      },
      {
        title: "Material Selection",
        description:
          "Suitable materials, finishes, and lighting options are considered for the project.",
        label: "SELECT",
      },
      {
        title: "Production",
        description:
          "The approved design moves into production with attention to details and finishing.",
        label: "CREATE",
      },
      {
        title: "Delivery & Installation",
        description:
          "The finished signage is prepared for delivery and installation according to the project requirements.",
        label: "COMPLETE",
      },
    ],
    bottomTitle: "A Thoughtful Process. A Better Result.",
    bottomDescription:
      "Every stage is planned to keep the design, materials, and final placement aligned with your requirements.",
  },

  "বাংলা": {
    eyebrow: "আমাদের কাজের পদ্ধতি",
    heading: "প্রাথমিক ধারণা থেকে চূড়ান্ত ইনস্টলেশন পর্যন্ত।",
    description:
      "একটি সুসংগঠিত প্রক্রিয়ার মাধ্যমে আপনার অফিসের চাহিদা অনুযায়ী সাইনেজ ডিজাইন ও প্রস্তুত করা হয়।",
    steps: [
      {
        title: "প্রাথমিক আলোচনা",
        description:
          "আপনার চাহিদা, পছন্দের ডিজাইন, লোকেশন এবং সাইনের উদ্দেশ্য সম্পর্কে বিস্তারিত জানা হয়।",
        label: "বুঝে নেওয়া",
      },
      {
        title: "ডিজাইন ও পরিকল্পনা",
        description:
          "আপনার কর্মক্ষেত্রের সাথে মিল রেখে ডিজাইন, মাপ, লেআউট ও ভিজ্যুয়াল পরিকল্পনা করা হয়।",
        label: "পরিকল্পনা",
      },
      {
        title: "ম্যাটেরিয়াল নির্বাচন",
        description:
          "প্রজেক্টের জন্য উপযুক্ত ম্যাটেরিয়াল, ফিনিশিং এবং লাইটিং অপশন বিবেচনা করা হয়।",
        label: "নির্বাচন",
      },
      {
        title: "প্রোডাকশন",
        description:
          "অনুমোদিত ডিজাইন অনুযায়ী প্রতিটি বিষয় ও ফিনিশিংয়ের প্রতি যত্ন নিয়ে কাজ তৈরি করা হয়।",
        label: "তৈরি করা",
      },
      {
        title: "ডেলিভারি ও ইনস্টলেশন",
        description:
          "প্রজেক্টের চাহিদা অনুযায়ী প্রস্তুত সাইন ডেলিভারি ও ইনস্টলেশনের ব্যবস্থা করা হয়।",
        label: "সম্পন্ন",
      },
    ],
    bottomTitle: "সুপরিকল্পিত প্রক্রিয়া। আরও সুন্দর ফলাফল।",
    bottomDescription:
      "প্রতিটি ধাপে ডিজাইন, ম্যাটেরিয়াল এবং চূড়ান্ত স্থাপনের মধ্যে সামঞ্জস্য রাখার চেষ্টা করা হয়।",
  },
};

const icons = [
  MessageCircle,
  PencilRuler,
  Layers3,
  Factory,
  Truck,
];

export default function OfficeReceptionSignsProcess() {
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
    <section className="overflow-hidden bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
            <Sparkles size={14} />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-[1.3] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.steps.map((step, index) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="group relative rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/5"
              >
                {/* Icon and Label */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <span className="text-[9px] font-bold tracking-[0.14em] text-[var(--muted)] sm:text-[10px]">
                    {step.label}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-9">
                  <h3 className="text-lg font-bold leading-snug text-[var(--foreground)]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Indicator */}
                <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-5">
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)]">
                    UTTARA SIGN
                  </span>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-3xl bg-[#1D1D1D] px-6 py-8 sm:px-9 sm:py-9"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#E63946]">
              <Sparkles size={23} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white sm:text-xl">
                {t.bottomTitle}
              </h3>

              <p className="mt-2 max-w-3xl text-sm leading-7 text-white/65">
                {t.bottomDescription}
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
