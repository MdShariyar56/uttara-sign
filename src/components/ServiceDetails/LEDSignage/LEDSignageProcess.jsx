
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  PencilRuler,
  Layers3,
  Factory,
  Wrench,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "HOW WE WORK",
    heading: "From First Idea to",
    highlight: "Final Installation.",
    description:
      "A thoughtful process helps turn your signage requirements into a clear design and a finished visual solution.",
    steps: [
      {
        icon: MessageCircle,
        title: "Initial Discussion",
        description:
          "We learn about your business, signage requirements, preferred style and project expectations.",
        tag: "UNDERSTAND",
      },
      {
        icon: PencilRuler,
        title: "Design & Planning",
        description:
          "We plan the signage concept, dimensions, layout and lighting approach according to your needs.",
        tag: "PLAN",
      },
      {
        icon: Layers3,
        title: "Material Selection",
        description:
          "Suitable materials, lighting components and finishing options are considered for the project.",
        tag: "SELECT",
      },
      {
        icon: Factory,
        title: "Production",
        description:
          "The approved design moves into production with attention to construction and finishing details.",
        tag: "CREATE",
      },
      {
        icon: Wrench,
        title: "Delivery & Installation",
        description:
          "The completed signage is prepared for delivery and installation according to the project arrangement.",
        tag: "COMPLETE",
      },
    ],
    bottomTitle: "A Clear Process. A Better Result.",
    bottomDescription:
      "Every project has different requirements. The exact workflow and timeline are discussed before work begins.",
    bottomLabel: "YOUR PROJECT, STEP BY STEP",
  },

  বাংলা: {
    eyebrow: "আমাদের কাজের পদ্ধতি",
    heading: "প্রথম ধারণা থেকে",
    highlight: "চূড়ান্ত ইনস্টলেশন।",
    description:
      "একটি পরিকল্পিত প্রক্রিয়ার মাধ্যমে আপনার সাইনেজের প্রয়োজনকে বাস্তব ডিজাইন ও চূড়ান্ত সমাধানে রূপ দেওয়া হয়।",
    steps: [
      {
        icon: MessageCircle,
        title: "প্রাথমিক আলোচনা",
        description:
          "আপনার ব্যবসা, সাইনেজের প্রয়োজন, পছন্দের ডিজাইন এবং প্রজেক্টের প্রত্যাশা সম্পর্কে জানা হয়।",
        tag: "বুঝে নেওয়া",
      },
      {
        icon: PencilRuler,
        title: "ডিজাইন ও পরিকল্পনা",
        description:
          "আপনার প্রয়োজন অনুযায়ী সাইনেজের ধারণা, মাপ, লেআউট এবং আলোর পরিকল্পনা করা হয়।",
        tag: "পরিকল্পনা",
      },
      {
        icon: Layers3,
        title: "উপকরণ নির্বাচন",
        description:
          "প্রজেক্টের জন্য উপযুক্ত উপকরণ, লাইটিং কম্পোনেন্ট এবং ফিনিশিং বিবেচনা করা হয়।",
        tag: "নির্বাচন",
      },
      {
        icon: Factory,
        title: "উৎপাদন",
        description:
          "অনুমোদিত ডিজাইন অনুযায়ী নির্মাণ ও ফিনিশিংয়ের বিষয়গুলো গুরুত্ব দিয়ে সাইনেজ তৈরি করা হয়।",
        tag: "তৈরি",
      },
      {
        icon: Wrench,
        title: "ডেলিভারি ও ইনস্টলেশন",
        description:
          "প্রজেক্টের পরিকল্পনা অনুযায়ী তৈরি সাইনেজ ডেলিভারি ও ইনস্টলেশনের জন্য প্রস্তুত করা হয়।",
        tag: "সম্পন্ন",
      },
    ],
    bottomTitle: "পরিকল্পিত কাজ। সুন্দর ফলাফল।",
    bottomDescription:
      "প্রতিটি প্রজেক্টের প্রয়োজন আলাদা। কাজ শুরুর আগে নির্দিষ্ট প্রক্রিয়া ও সময়সীমা আলোচনা করা হয়।",
    bottomLabel: "ধাপে ধাপে আপনার প্রজেক্ট",
  },
};

export default function LEDSignageProcess() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-5 py-20 transition-colors duration-300 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[var(--brand)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-9 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
            <span className="mt-2 block text-[var(--brand)]">
              {t.highlight}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Process Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={`${lang}-${step.title}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group relative"
              >
                {/* Icon */}
                <div className="mb-7 flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--brand)] shadow-sm transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white">
                  <Icon size={27} strokeWidth={1.7} />
                </div>

                {/* Card */}
                <div className="h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[var(--brand)]/40 group-hover:shadow-lg group-hover:shadow-black/[0.04]">
                  <span className="inline-flex rounded-full bg-[var(--brand)]/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-[var(--brand)]">
                    {step.tag}
                  </span>

                  <h3 className="mt-5 text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {step.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <span className="h-[2px] w-9 bg-[var(--brand)] transition-all duration-300 group-hover:w-16" />

                    <ArrowUpRight
                      size={18}
                      className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col gap-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
            <CheckCircle2 size={24} />
          </div>

          <div>
            <h4 className="text-base font-bold text-[var(--foreground)]">
              {t.bottomTitle}
            </h4>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {t.bottomDescription}
            </p>
          </div>

          <span className="shrink-0 text-xs font-bold tracking-wider text-[var(--brand)] sm:ml-auto">
            {t.bottomLabel}
          </span>
        </motion.div>

      </div>
    </section>
  );
}
