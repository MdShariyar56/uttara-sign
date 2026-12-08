
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Palette,
  Lightbulb,
  Ruler,
  Building2,
  Settings2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "DESIGN & SPECIFICATIONS",
    heading: "The Details Behind The Design",
    description:
      "Explore the key design considerations and signage elements that shape this project concept.",
    specifications: [
      {
        title: "Signage Category",
        description: "The primary signage type selected for the concept.",
      },
      {
        title: "Materials & Finish",
        description: "Material and finishing choices for the visual direction.",
      },
      {
        title: "Design Approach",
        description: "A balanced design language focused on brand identity.",
      },
      {
        title: "Lighting Concept",
        description: "Lighting considerations based on the signage style.",
      },
      {
        title: "Installation Context",
        description: "The intended environment and placement of the sign.",
      },
      {
        title: "Customization",
        description: "Design details can be adapted to project requirements.",
      },
    ],
    noteTitle: "Designed Around Your Requirements",
    note:
      "Every signage project can have different dimensions, materials, finishes and installation needs. Final specifications should be confirmed during project planning.",
    tag: "CUSTOM DESIGN",
  },

  বাংলা: {
    eyebrow: "ডিজাইন ও স্পেসিফিকেশন",
    heading: "ডিজাইনের পেছনের বিস্তারিত",
    description:
      "এই প্রজেক্টের ডিজাইন কনসেপ্ট তৈরিতে ব্যবহৃত গুরুত্বপূর্ণ বিষয় ও সাইনেজের বৈশিষ্ট্যগুলো দেখুন।",
    specifications: [
      {
        title: "সাইনেজ ক্যাটাগরি",
        description: "কনসেপ্টের জন্য নির্বাচন করা মূল সাইনেজের ধরন।",
      },
      {
        title: "উপকরণ ও ফিনিশিং",
        description: "ভিজ্যুয়াল ডিজাইনের জন্য উপকরণ ও ফিনিশিংয়ের পরিকল্পনা।",
      },
      {
        title: "ডিজাইন পদ্ধতি",
        description: "ব্র্যান্ড পরিচিতিকে গুরুত্ব দিয়ে তৈরি ভারসাম্যপূর্ণ ডিজাইন।",
      },
      {
        title: "লাইটিং কনসেপ্ট",
        description: "সাইনেজের ধরন অনুযায়ী আলো ব্যবহারের পরিকল্পনা।",
      },
      {
        title: "স্থাপনের পরিবেশ",
        description: "সাইনটি কোথায় এবং কীভাবে স্থাপন করা হবে তার ধারণা।",
      },
      {
        title: "কাস্টমাইজেশন",
        description: "প্রজেক্টের প্রয়োজন অনুযায়ী ডিজাইনের পরিবর্তনের সুযোগ।",
      },
    ],
    noteTitle: "আপনার প্রয়োজন অনুযায়ী ডিজাইন",
    note:
      "প্রতিটি সাইনেজ প্রজেক্টের মাপ, উপকরণ, ফিনিশিং এবং স্থাপনের প্রয়োজন আলাদা হতে পারে। কাজ শুরুর আগে চূড়ান্ত স্পেসিফিকেশন নিশ্চিত করা উচিত।",
    tag: "কাস্টম ডিজাইন",
  },
};

const icons = [
  Layers3,
  Palette,
  Sparkles,
  Lightbulb,
  Building2,
  Settings2,
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectSpecifications({ project }) {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLang(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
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

  const t = content[lang];

  const projectTitle =
    project?.title?.[lang] || project?.title?.EN;

  return (
    <section className="overflow-hidden bg-[var(--surface)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-xs">
            <Ruler size={15} />
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Specification Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.specifications.map((item, index) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/5 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-[var(--muted)]">
                    {lang === "বাংলা"
                      ? ["০১", "০২", "০৩", "০৪", "০৫", "০৬"][index]
                      : `0${index + 1}`}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-[var(--foreground)]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>

                <ArrowUpRight
                  size={18}
                  className="absolute bottom-6 right-6 text-[var(--muted)] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--brand)] group-hover:opacity-100"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Information */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-8 overflow-hidden rounded-2xl bg-[#1D1D1D] p-7 sm:p-10"
        >
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#E63946]/20 blur-[80px]" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-widest text-[#FF737B]">
                {t.tag}
              </span>

              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                {t.noteTitle}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/65 sm:text-[15px]">
                {t.note}
              </p>

              <p className="mt-3 text-xs font-semibold text-white/45">
                {projectTitle}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#FF737B]">
              <Sparkles size={30} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
