
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lightbulb,
  Palette,
  Layers3,
  Sparkles,
  Target,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "PROJECT OVERVIEW",
    heading: "Thoughtful Design. Meaningful Impact.",
    description:
      "Every signage concept begins with an idea. Our focus is to combine visual appeal, practical design and brand identity into one cohesive presentation.",
    introTitle: "About This Project",
    intro:
      "This project showcases a signage design concept created to communicate a brand identity through form, materials and visual presentation. The design direction focuses on clarity, balance and a distinctive appearance.",
    objectiveTitle: "The Design Objective",
    objective:
      "The objective is to create a signage concept that feels consistent with the brand, attracts attention and communicates its message clearly within its intended environment.",
    highlights: "Design Highlights",
    features: [
      {
        title: "Visual Identity",
        description:
          "A distinctive visual direction that supports brand recognition.",
      },
      {
        title: "Material & Finish",
        description:
          "A considered combination of materials, textures and finishes.",
      },
      {
        title: "Practical Design",
        description:
          "A balanced approach to visibility, placement and usability.",
      },
    ],
    note: "A closer look at the creative thinking behind the concept.",
  },

  বাংলা: {
    eyebrow: "প্রজেক্ট পরিচিতি",
    heading: "পরিকল্পিত ডিজাইন। আকর্ষণীয় উপস্থাপনা।",
    description:
      "প্রতিটি সাইনেজ কনসেপ্টের শুরু হয় একটি আইডিয়া থেকে। আমাদের লক্ষ্য হলো দৃষ্টিনন্দন ডিজাইন, ব্যবহারিক পরিকল্পনা এবং ব্র্যান্ড পরিচিতিকে একসঙ্গে উপস্থাপন করা।",
    introTitle: "প্রজেক্ট সম্পর্কে",
    intro:
      "এই প্রজেক্টে একটি সাইনেজ ডিজাইন কনসেপ্ট তুলে ধরা হয়েছে, যেখানে আকৃতি, উপকরণ এবং ভিজ্যুয়াল উপস্থাপনার মাধ্যমে ব্র্যান্ডের পরিচিতি প্রকাশ করা হয়েছে। ডিজাইনে গুরুত্ব দেওয়া হয়েছে স্বচ্ছতা, ভারসাম্য এবং স্বতন্ত্র লুকের ওপর।",
    objectiveTitle: "ডিজাইনের উদ্দেশ্য",
    objective:
      "এমন একটি সাইনেজ কনসেপ্ট তৈরি করা, যা ব্র্যান্ডের সঙ্গে সামঞ্জস্যপূর্ণ, সহজেই নজর কাড়ে এবং নির্দিষ্ট পরিবেশে পরিষ্কারভাবে বার্তা প্রকাশ করে।",
    highlights: "ডিজাইনের বিশেষ দিক",
    features: [
      {
        title: "ভিজ্যুয়াল পরিচিতি",
        description:
          "ব্র্যান্ডকে আলাদাভাবে তুলে ধরার জন্য স্বতন্ত্র ভিজ্যুয়াল ডিজাইন।",
      },
      {
        title: "উপকরণ ও ফিনিশিং",
        description:
          "উপকরণ, টেক্সচার এবং ফিনিশিংয়ের পরিকল্পিত সমন্বয়।",
      },
      {
        title: "ব্যবহারিক ডিজাইন",
        description:
          "দৃশ্যমানতা, স্থাপন এবং ব্যবহারিক সুবিধার মধ্যে ভারসাম্য।",
      },
    ],
    note: "এই কনসেপ্টের পেছনের সৃজনশীল পরিকল্পনাটি আরও কাছ থেকে দেখুন।",
  },
};

const featureIcons = [Target, Layers3, Lightbulb];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectOverview({ project }) {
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

  return (
    <section className="relative overflow-hidden bg-[var(--surface)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-xs">
            <Sparkles size={15} />
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Overview Content */}
        <div className="grid gap-5 lg:grid-cols-2">

          {/* About Project */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-9"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
              <Layers3 size={23} />
            </div>

            <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
              {t.introTitle}
            </h3>

            <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-[15px]">
              {t.intro}
            </p>

            <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-[var(--brand)]">
              <span className="h-px w-8 bg-[var(--brand)]" />
              {project?.category}
            </div>
          </motion.div>

          {/* Objective */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl bg-[#1D1D1D] p-6 sm:p-9"
          >
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#E63946]/20 blur-[65px]" />

            <div className="relative">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#FF6872]">
                <Target size={23} />
              </div>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                {t.objectiveTitle}
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/65 sm:text-[15px]">
                {t.objective}
              </p>

              <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-white/80">
                <ArrowUpRight size={16} className="text-[#FF6872]" />
                {t.note}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Design Highlights */}
        <div className="mt-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="h-8 w-1 rounded-full bg-[var(--brand)]" />

            <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
              {t.highlights}
            </h3>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.features.map((feature, index) => {
              const Icon = featureIcons[index];

              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/5 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-colors group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <span className="text-xs font-bold text-[var(--muted)]">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="mt-6 text-lg font-bold text-[var(--foreground)]">
                    {feature.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
