
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  PencilRuler,
  Layers3,
  Printer,
  PackageCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "HOW WE WORK",
    heading: "From Your Idea to the Final Print.",
    description:
      "A clear and organized process helps turn your printing requirements into finished visual materials.",
    steps: [
      {
        icon: MessageCircle,
        title: "Initial Discussion",
        description:
          "We discuss your project, design requirements, print size, quantity, and intended use.",
      },
      {
        icon: PencilRuler,
        title: "Design & Planning",
        description:
          "The artwork, layout, dimensions, and print specifications are reviewed and prepared.",
      },
      {
        icon: Layers3,
        title: "Material Selection",
        description:
          "Suitable print media and finishing options are considered according to your project.",
      },
      {
        icon: Printer,
        title: "Printing & Production",
        description:
          "The approved artwork moves into the printing and production stage.",
      },
      {
        icon: PackageCheck,
        title: "Quality Check & Delivery",
        description:
          "The finished print is checked before the agreed collection or delivery arrangement.",
      },
    ],
    bottomTitle: "Every detail matters.",
    bottomDescription:
      "From artwork preparation to the final output, each stage contributes to the finished result.",
    bottomTag: "PRINT WITH PURPOSE",
  },

  "বাংলা": {
    eyebrow: "আমাদের কাজের ধাপ",
    heading: "আপনার ধারণা থেকে চূড়ান্ত প্রিন্ট পর্যন্ত।",
    description:
      "একটি সুসংগঠিত প্রক্রিয়ার মাধ্যমে আপনার প্রিন্টিংয়ের চাহিদাকে চূড়ান্ত ভিজ্যুয়াল ম্যাটেরিয়ালে রূপ দেওয়া হয়।",
    steps: [
      {
        icon: MessageCircle,
        title: "প্রাথমিক আলোচনা",
        description:
          "আপনার প্রজেক্ট, ডিজাইনের প্রয়োজন, প্রিন্টের আকার, পরিমাণ এবং ব্যবহারের উদ্দেশ্য নিয়ে আলোচনা করা হয়।",
      },
      {
        icon: PencilRuler,
        title: "ডিজাইন ও পরিকল্পনা",
        description:
          "আর্টওয়ার্ক, লেআউট, মাপ এবং প্রিন্টের প্রয়োজনীয় বিষয়গুলো পর্যালোচনা ও প্রস্তুত করা হয়।",
      },
      {
        icon: Layers3,
        title: "ম্যাটেরিয়াল নির্বাচন",
        description:
          "প্রজেক্ট অনুযায়ী উপযুক্ত প্রিন্ট মিডিয়া এবং ফিনিশিংয়ের বিকল্প বিবেচনা করা হয়।",
      },
      {
        icon: Printer,
        title: "প্রিন্টিং ও প্রোডাকশন",
        description:
          "অনুমোদিত ডিজাইন প্রিন্টিং ও প্রোডাকশনের পর্যায়ে পাঠানো হয়।",
      },
      {
        icon: PackageCheck,
        title: "কোয়ালিটি চেক ও ডেলিভারি",
        description:
          "সম্পন্ন প্রিন্ট নির্ধারিত সংগ্রহ বা ডেলিভারির ব্যবস্থা অনুযায়ী হস্তান্তরের আগে পরীক্ষা করা হয়।",
      },
    ],
    bottomTitle: "প্রতিটি বিষয়ই গুরুত্বপূর্ণ।",
    bottomDescription:
      "আর্টওয়ার্ক প্রস্তুতি থেকে চূড়ান্ত আউটপুট পর্যন্ত প্রতিটি ধাপই ভালো ফলাফলের জন্য গুরুত্বপূর্ণ।",
    bottomTag: "পরিকল্পিত প্রিন্টিং",
  },
};

export default function DigitalPrintingBannersProcess() {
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
    <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.09 }}
                className="group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-lg sm:p-5 lg:p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <CheckCircle2
                    size={18}
                    className="text-[var(--border)] transition-colors duration-300 group-hover:text-[var(--brand)]"
                  />
                </div>

                <h3 className="mt-7 text-base font-bold leading-snug text-[var(--foreground)]">
                  {step.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-[var(--muted)] sm:text-[13px]">
                  {step.description}
                </p>

                <div className="mt-6 h-[2px] w-8 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
              <CheckCircle2 size={21} />
            </div>

            <div>
              <h3 className="text-base font-bold text-[var(--foreground)] sm:text-lg">
                {t.bottomTitle}
              </h3>

              <p className="mt-2 max-w-2xl text-xs leading-6 text-[var(--muted)] sm:text-sm">
                {t.bottomDescription}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
            {t.bottomTag}
            <ArrowUpRight size={16} />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
