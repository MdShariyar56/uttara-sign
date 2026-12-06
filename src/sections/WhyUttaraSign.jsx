"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Ruler,
  PencilRuler,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const content = {
  EN: {
    eyebrow: "Why Uttara Sign",
    headingLine1: "More Than Signs.",
    headingHighlight: "We Build Your Brand Presence.",
    topDescription:
      "Every business has different signage requirements. We focus on understanding your project, discussing suitable solutions and guiding you through the process from consultation to delivery and installation.",
    statementBadge: "PROFESSIONAL SIGNAGE SOLUTIONS",
    statementTitleLine1: "Signs That",
    statementTitleHighlight: "Build Business.",
    statementDescription:
      "From understanding your requirements to planning your signage project, every step starts with your business needs.",
    statementFooter: "Your Brand. Your Signage.",
    reasons: [
      {
        number: "01",
        icon: Lightbulb,
        title: "Business-Focused Solutions",
        description:
          "Signage solutions designed around your business, brand identity and project requirements.",
      },
      {
        number: "02",
        icon: Ruler,
        title: "Consultation & Measurement",
        description:
          "Understand your project requirements and discuss the appropriate signage size and placement.",
      },
      {
        number: "03",
        icon: PencilRuler,
        title: "Design & Quotation",
        description:
          "Discuss design preferences, project specifications and quotation before production begins.",
      },
      {
        number: "04",
        icon: MapPin,
        title: "Dhaka-Focused Installation",
        description:
          "Accepting inquiries nationwide, with site visits and installation focused on Dhaka.",
      },
    ],
    coverageTitle: "Serving Businesses Across Bangladesh",
    coverageDescription:
      "We welcome inquiries nationwide. Site visits and installation are Dhaka-focused. Outside-Dhaka delivery and installation are confirmed project by project.",
    ctaButton: "Discuss Your Project",
  },
  বাংলা: {
    eyebrow: "কেন উত্তরা সাইন",
    headingLine1: "শুধু সাইনবোর্ড নয়।",
    headingHighlight: "আমরা আপনার ব্র্যান্ড পরিচয় গড়ে তুলি।",
    topDescription:
      "প্রতিটি ব্যবসার সাইনেজ চাহিদা ভিন্ন। আমরা আপনার প্রজেক্ট ভালোভাবে বুঝে সঠিক সমাধান নিয়ে আলোচনা করি এবং পরামর্শ থেকে শুরু করে ডেলিভারি ও ইনস্টলেশন পর্যন্ত প্রতিটি ধাপে পাশে থাকি।",
    statementBadge: "প্রফেশনাল সাইনএজ সলিউশনস",
    statementTitleLine1: "যে সাইনেজ",
    statementTitleHighlight: "ব্যবসা গড়ে তোলে।",
    statementDescription:
      "আপনার চাহিদা বোঝা থেকে শুরু করে সাইনেজ প্রজেক্টের পরিকল্পনা—প্রতিটি পদক্ষেপ শুরু হয় আপনার ব্যবসার প্রয়োজনকে কেন্দ্র করে।",
    statementFooter: "আপনার ব্র্যান্ড। আপনার সাইনেজ।",
    reasons: [
      {
        number: "০১",
        icon: Lightbulb,
        title: "বিজনেস-ফোকাসড সলিউশনস",
        description:
          "আপনার ব্যবসা, ব্র্যান্ড আইডেন্টিটি এবং প্রজেক্টের চাহিদা অনুযায়ী তৈরি সাইনেজ সমাধান।",
      },
      {
        number: "০২",
        icon: Ruler,
        title: "পরামর্শ ও পরিমাপ",
        description:
          "প্রজেক্টের প্রয়োজনীয়তা বুঝে সঠিক সাইনেজের মাপ ও প্লেসমেন্ট নিয়ে বিস্তারিত আলোচনা।",
      },
      {
        number: "০৩",
        icon: PencilRuler,
        title: "ডিজাইন ও কোটেশন",
        description:
          "প্রোডাকশন শুরুর আগেই ডিজাইনের পছন্দ, স্পেসিফিকেশন ও কোটেশন চূড়ান্ত করা।",
      },
      {
        number: "০৪",
        icon: MapPin,
        title: "ঢাকা-কেন্দ্রিক ইনস্টলেশন",
        description:
          "সারা দেশ থেকে inquiry গ্রহণ করা হয়, আর সাইট ভিজিট ও ইনস্টলেশন মূলত ঢাকায় পরিচালিত হয়।",
      },
    ],
    coverageTitle: "সারা বাংলাদেশের ব্যবসায়ীদের সেবায়",
    coverageDescription:
      "আমরা দেশব্যাপী inquiry গ্রহণ করি। সাইট ভিজিট ও ইনস্টলেশন ঢাকা-কেন্দ্রিক। ঢাকার বাইরে ডেলিভারি ও ইনস্টলেশন প্রজেক্ট অনুযায়ী নিশ্চিত করা হয়।",
    ctaButton: "প্রজেক্ট নিয়ে কথা বলুন",
  },
};

export default function WhyUttaraSign() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const savedLang = localStorage.getItem("uttara-language");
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
        event.key === "uttara-language" &&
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
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <motion.div
            key={`heading-${lang}`}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E63946]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="max-w-[650px] text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[52px]">
              {t.headingLine1}
              <span className="block text-[#E63946]">{t.headingHighlight}</span>
            </h2>
          </motion.div>

          <motion.div
            key={`desc-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p
              className="max-w-[540px] text-sm leading-7 sm:text-base lg:ml-auto"
              style={{ color: "var(--muted)" }}
            >
              {t.topDescription}
            </p>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12">
          {/* Brand Statement Card */}
          <motion.div
            key={`card-${lang}`}
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-xl bg-[#1D1D1D] p-7 text-white sm:p-10 lg:col-span-5"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#E63946]/30" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-xs text-white/80">
                <span className="h-2 w-2 rounded-full bg-[#E63946]" />
                {t.statementBadge}
              </span>

              <h3 className="mt-9 max-w-[400px] text-3xl font-bold leading-tight sm:text-4xl">
                {t.statementTitleLine1}
                <span className="block text-[#E63946]">
                  {t.statementTitleHighlight}
                </span>
              </h3>

              <p className="mt-5 max-w-[360px] text-sm leading-7 text-white/65">
                {t.statementDescription}
              </p>
            </div>

            <div className="relative z-10 mt-12 flex items-center justify-between border-t border-white/15 pt-5">
              <span className="text-sm font-medium text-white/70">
                {t.statementFooter}
              </span>

              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E63946]">
                <ArrowUpRight size={21} />
              </span>
            </div>
          </motion.div>

          {/* Reasons Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {t.reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <motion.div
                  key={`${lang}-${reason.number}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E63946]/50 sm:p-7"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E63946]/10 text-[#E63946] transition-all duration-300 group-hover:bg-[#E63946] group-hover:text-white">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>

                    <span
                      className="text-sm font-semibold tracking-widest"
                      style={{ color: "var(--muted)" }}
                    >
                      {reason.number}
                    </span>
                  </div>

                  <h3
                    className="mt-7 text-lg font-bold leading-snug"
                    style={{ color: "var(--foreground)" }}
                  >
                    {reason.title}
                  </h3>

                  <p
                    className="mt-3 text-sm leading-6"
                    style={{ color: "var(--muted)" }}
                  >
                    {reason.description}
                  </p>

                  <div className="mt-6 h-[2px] w-9 bg-[#E63946] transition-all duration-300 group-hover:w-16" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Coverage Note */}
        <motion.div
          key={`coverage-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-6 flex flex-col gap-5 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          style={{
            background: "var(--background)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E63946]/10 text-[#E63946]">
              <CheckCircle2 size={22} />
            </div>

            <div>
              <h3 className="font-bold">{t.coverageTitle}</h3>

              <p
                className="mt-2 max-w-[650px] text-sm leading-6"
                style={{ color: "var(--muted)" }}
              >
                {t.coverageDescription}
              </p>
            </div>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#E63946] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#c92e3a]"
          >
            {t.ctaButton}
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}