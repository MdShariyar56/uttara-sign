"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Ruler,
  PencilRuler,
  Factory,
  Truck,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const content = {
  EN: {
    eyebrow: "Our Working Process",
    headingLine1: "From First Idea to",
    headingHighlight: "Final Installation.",
    description:
      "A clear and structured approach to your signage project. From the initial inquiry to delivery and installation, every stage is planned around your requirements.",
    stepLabel: "STEP",
    steps: [
      {
        number: "01",
        title: "Initial Inquiry",
        subtitle: "Tell Us Your Needs",
        description:
          "Share your signage requirements, business details and project ideas with our team.",
        icon: MessageCircle,
      },
      {
        number: "02",
        title: "Consultation",
        subtitle: "Understand the Project",
        description:
          "Discuss project requirements, measurements, placement and suitable signage options.",
        icon: Ruler,
      },
      {
        number: "03",
        title: "Design & Quotation",
        subtitle: "Plan Your Signage",
        description:
          "Discuss design preferences, project specifications and the quotation for your approval.",
        icon: PencilRuler,
      },
      {
        number: "04",
        title: "Production",
        subtitle: "Bring It to Life",
        description:
          "Production begins after the project details and quotation are approved.",
        icon: Factory,
      },
      {
        number: "05",
        title: "Delivery & Installation",
        subtitle: "Complete Your Project",
        description:
          "Arrange delivery and installation according to the agreed project requirements.",
        icon: Truck,
      },
    ],
    ctaEyebrow: "Start Your Journey",
    ctaTitle: "Ready to discuss your signage project?",
    ctaDescription: "Share your ideas and requirements with Uttara Sign.",
    ctaButton: "Get a Quotation",
  },
  বাংলা: {
    eyebrow: "আমাদের কাজের প্রক্রিয়া",
    headingLine1: "প্রথম ভাবনা থেকে",
    headingHighlight: "চূড়ান্ত ইনস্টলেশন।",
    description:
      "আপনার সাইনেজ প্রজেক্টের জন্য একটি স্পষ্ট ও সুশৃঙ্খল পদ্ধতি। প্রাথমিক inquiry থেকে শুরু করে ডেলিভারি ও ইনস্টলেশন—প্রতিটি ধাপ আপনার চাহিদা অনুযায়ী সাজানো হয়।",
    stepLabel: "ধাপ",
    steps: [
      {
        number: "০১",
        title: "প্রাথমিক inquiry",
        subtitle: "আপনার চাহিদা জানান",
        description:
          "আমাদের টিমের সাথে আপনার সাইনেজের চাহিদা, ব্যবসার তথ্য এবং প্রজেক্টের ভাবনা শেয়ার করুন।",
        icon: MessageCircle,
      },
      {
        number: "০২",
        title: "পরামর্শ",
        subtitle: "প্রজেক্ট ভালোভাবে বুঝে নেওয়া",
        description:
          "প্রজেক্টের প্রয়োজনীয়তা, মাপজোখ, প্লেসমেন্ট এবং মানানসই সাইনেজ অপশন নিয়ে আলোচনা করুন।",
        icon: Ruler,
      },
      {
        number: "০৩",
        title: "ডিজাইন ও কোটেশন",
        subtitle: "সাইনেজের পরিকল্পনা",
        description:
          "আপনার অনুমোদনের জন্য ডিজাইনের পছন্দ, প্রজেক্ট স্পেসিফিকেশন ও কোটেশন নিয়ে আলোচনা করুন।",
        icon: PencilRuler,
      },
      {
        number: "০৪",
        title: "প্রোডাকশন",
        subtitle: "কাজ বাস্তবে রূপ দেওয়া",
        description:
          "প্রজেক্টের বিস্তারিত ও কোটেশন অনুমোদিত হওয়ার পর প্রোডাকশনের কাজ শুরু হয়।",
        icon: Factory,
      },
      {
        number: "০৫",
        title: "ডেলিভারি ও ইনস্টলেশন",
        subtitle: "প্রজেক্ট সম্পন্ন করা",
        description:
          "নির্ধারিত প্রজেক্ট চাহিদা অনুযায়ী ডেলিভারি ও ইনস্টলেশনের ব্যবস্থা করা হয়।",
        icon: Truck,
      },
    ],
    ctaEyebrow: "যাত্রা শুরু করুন",
    ctaTitle: "আপনার সাইনেজ প্রজেক্ট নিয়ে কথা বলতে প্রস্তুত?",
    ctaDescription: "উত্তরা সাইনের সাথে আপনার আইডিয়া ও প্রয়োজনীয়তা শেয়ার করুন।",
    ctaButton: "কোটেশন নিন",
  },
};

export default function WorkingProcess() {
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
      id="working-process"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        {/* Section Header */}
        <div className="mx-auto max-w-[760px] text-center">
          <motion.div
            key={`eyebrow-${lang}`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#E63946]" />

            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-8 bg-[#E63946]" />
          </motion.div>

          <motion.h2
            key={`title-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[52px]"
          >
            {t.headingLine1}
            <span className="block text-[#E63946]">{t.headingHighlight}</span>
          </motion.h2>

          <motion.p
            key={`desc-${lang}`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-5 max-w-[600px] text-sm leading-7 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            {t.description}
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative mt-16 lg:mt-24">
          {/* Desktop Connecting Line */}
          <div
            className="absolute left-[10%] right-[10%] top-[39px] hidden h-[2px] lg:block"
            style={{ background: "var(--border)" }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full origin-left bg-[#E63946]"
            />
          </div>

          {/* Process Steps */}
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {t.steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={`${lang}-${step.number}`}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                  }}
                  className="relative"
                >
                  {/* Icon Circle */}
                  <div className="relative z-10 flex h-[80px] w-[80px] items-center justify-center rounded-full border-2 border-[#E63946] bg-[var(--background)] text-[#E63946] shadow-[0_0_0_8px_var(--background)] transition-all duration-300 hover:bg-[#E63946] hover:text-white">
                    <Icon size={29} strokeWidth={1.7} />
                  </div>

                  {/* Step Content */}
                  <div className="mt-7">
                    <span className="text-xs font-bold tracking-[0.18em] text-[#E63946]">
                      {t.stepLabel} {step.number}
                    </span>

                    <h3 className="mt-3 text-xl font-bold leading-snug">
                      {step.title}
                    </h3>

                    <p
                      className="mt-2 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--muted)" }}
                    >
                      {step.subtitle}
                    </p>

                    <p
                      className="mt-4 text-sm leading-7"
                      style={{ color: "var(--muted)" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          key={`cta-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-start justify-between gap-5 rounded-xl border p-6 sm:flex-row sm:items-center sm:p-8 lg:mt-20"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E63946]">
              {t.ctaEyebrow}
            </span>

            <h3 className="mt-3 text-xl font-bold sm:text-2xl">
              {t.ctaTitle}
            </h3>

            <p
              className="mt-2 text-sm leading-6"
              style={{ color: "var(--muted)" }}
            >
              {t.ctaDescription}
            </p>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#E63946] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#c92e3a]"
          >
            {t.ctaButton}
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}