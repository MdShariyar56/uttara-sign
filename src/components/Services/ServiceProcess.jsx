"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageCircle,
  ClipboardList,
  Palette,
  Hammer,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "HOW WE WORK",
    headingStart: "A Clear Process.",
    headingHighlight: " Better Results.",
    description:
      "From the first conversation to the final handover, every stage helps move your signage project forward with clarity.",
    stepPrefix: "STEP",
    steps: [
      {
        number: "01",
        title: "Share Your Idea",
        description:
          "Tell us about your signage requirements, ideas, preferred style and project goals.",
        icon: MessageCircle,
        tag: "INITIAL DISCUSSION",
      },
      {
        number: "02",
        title: "Understand & Plan",
        description:
          "We discuss the project details, explore suitable options and plan the next steps.",
        icon: ClipboardList,
        tag: "PROJECT PLANNING",
      },
      {
        number: "03",
        title: "Design & Approval",
        description:
          "Review the proposed design direction and finalize the concept before moving forward.",
        icon: Palette,
        tag: "CREATIVE DIRECTION",
      },
      {
        number: "04",
        title: "Production & Preparation",
        description:
          "The approved concept moves into the production and preparation stage.",
        icon: Hammer,
        tag: "PRODUCTION STAGE",
      },
      {
        number: "05",
        title: "Final Delivery",
        description:
          "The completed signage is prepared for handover or installation according to the project agreement.",
        icon: CheckCircle2,
        tag: "PROJECT COMPLETION",
      },
    ],
    ctaEyebrow: "READY TO GET STARTED?",
    ctaHeading: "Have a signage project in mind?",
    ctaDescription:
      "Share your requirements and take the first step toward your next signage project.",
    ctaButton: "Start Your Project",
  },
  বাংলা: {
    eyebrow: "আমাদের কর্মপদ্ধতি",
    headingStart: "স্বচ্ছ প্রক্রিয়া।",
    headingHighlight: " আরও ভালো ফলাফল।",
    description:
      "প্রথম আলোচনা থেকে চূড়ান্ত হস্তান্তর পর্যন্ত প্রতিটি ধাপ আপনার সাইনেজ প্রজেক্টকে স্পষ্টতা ও নির্ভুলতার সাথে এগিয়ে নিতে সাহায্য করে।",
    stepPrefix: "ধাপ",
    steps: [
      {
        number: "০১",
        title: "আপনার ভাবনা জানান",
        description:
          "আপনার সাইনেজের চাহিদা, আইডিয়া, পছন্দের স্টাইল এবং প্রজেক্টের লক্ষ্য সম্পর্কে আমাদের জানান।",
        icon: MessageCircle,
        tag: "প্রাথমিক আলোচনা",
      },
      {
        number: "০২",
        title: "বুঝে নেওয়া ও পরিকল্পনা",
        description:
          "আমরা প্রজেক্টের বিস্তারিত আলোচনা করি, মানানসই অপশনগুলো যাচাই করি এবং পরবর্তী ধাপের পরিকল্পনা সাজাই।",
        icon: ClipboardList,
        tag: "প্রজেক্ট প্ল্যানিং",
      },
      {
        number: "০৩",
        title: "ডিজাইন ও অনুমোদন",
        description:
          "প্রস্তাবিত ডিজাইন কনসেপ্ট যাচাই করুন এবং মূল কাজে যাওয়ার আগে চূড়ান্ত অনুমোদন দিন।",
        icon: Palette,
        tag: "ক্রিয়েটিভ ডিরেকশন",
      },
      {
        number: "০৪",
        title: "প্রোডাকশন ও প্রস্তুতি",
        description:
          "অনুমোদিত কনসেপ্ট অনুযায়ী প্রোডাকশন এবং ফিনিশিংয়ের প্রস্তুতি শুরু হয়।",
        icon: Hammer,
        tag: "প্রোডাকশন পর্যায়",
      },
      {
        number: "০৫",
        title: "চূড়ান্ত ডেলিভারি",
        description:
          "প্রজেক্টের চুক্তি অনুযায়ী তৈরি সাইনেজ হস্তান্তর বা ইনস্টলেশনের জন্য প্রস্তুত করা হয়।",
        icon: CheckCircle2,
        tag: "প্রজেক্ট সমাপ্তি",
      },
    ],
    ctaEyebrow: "শুরু করতে প্রস্তুত?",
    ctaHeading: "আপনার কি কোনো সাইনেজ প্রজেক্টের ভাবনা আছে?",
    ctaDescription:
      "আপনার প্রয়োজন শেয়ার করুন এবং পরবর্তী সাইনেজ প্রজেক্টের প্রথম ধাপ শুরু করুন।",
    ctaButton: "প্রজেক্ট শুরু করুন",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ServiceProcess() {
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
    <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          key={`header-${lang}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center lg:mb-20"
        >
          <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[var(--brand)]">
            <span className="h-px w-8 bg-[var(--brand)]" />
            {t.eyebrow}
            <span className="h-px w-8 bg-[var(--brand)]" />
          </span>

          <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-[46px]">
            {t.headingStart}
            <span className="text-[var(--brand)]">{t.headingHighlight}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="absolute left-0 right-0 top-[34px] hidden h-px bg-[var(--border)] lg:block" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {t.steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={`${lang}-${step.number}`}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                  className="group relative"
                >
                  {/* Step Number & Icon */}
                  <div className="relative z-10 mb-7 flex items-center gap-4 lg:block">
                    <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] shadow-sm transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white group-hover:shadow-lg group-hover:shadow-red-500/15 lg:mb-6">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    <span className="text-xs font-bold tracking-[0.15em] text-[var(--brand)] sm:text-sm">
                      {t.stepPrefix} {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="lg:pr-3">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[var(--muted)]">
                      {step.tag}
                    </span>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {step.description}
                    </p>
                  </div>

                  {/* Mobile Connector */}
                  {index !== t.steps.length - 1 && (
                    <div className="absolute left-[33px] top-[68px] -bottom-10 w-px bg-[var(--border)] lg:hidden" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          key={`cta-${lang}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9 md:flex-row md:items-center lg:mt-24 lg:p-12"
        >
          <div>
            <span className="text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
              {t.ctaEyebrow}
            </span>

            <h3 className="mt-3 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              {t.ctaHeading}
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)]">
              {t.ctaDescription}
            </p>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[var(--brand)] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20"
          >
            {t.ctaButton}
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}