
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Sparkles,
  Palette,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "MATERIAL & FINISH OPTIONS",
    heading: "The Details Make the Difference.",
    description:
      "Explore different metal finishes and design options to create signage that complements your brand's visual identity.",
    materials: [
      {
        icon: Layers3,
        title: "Brushed Stainless Steel",
        description:
          "A subtle linear texture that creates a refined, understated metallic appearance.",
        tag: "TEXTURED FINISH",
      },
      {
        icon: Sparkles,
        title: "Mirror Finish",
        description:
          "A reflective surface that gives lettering a polished and eye-catching metallic look.",
        tag: "REFLECTIVE FINISH",
      },
      {
        icon: Palette,
        title: "Colored PVD Finish",
        description:
          "A colored surface finish that can introduce a distinctive visual character to metal lettering.",
        tag: "COLOR FINISH",
      },
      {
        icon: ShieldCheck,
        title: "Custom Finish",
        description:
          "A tailored appearance selected according to the project's design direction and requirements.",
        tag: "CUSTOM OPTION",
      },
    ],
    noteTitle: "Choose the Right Finish.",
    noteDescription:
      "Material grade, finish availability and suitability should be confirmed according to the actual project requirements.",
    bottomLabel: "DESIGNED AROUND YOUR BRAND",
  },
  বাংলা: {
    eyebrow: "ম্যাটেরিয়াল ও ফিনিশ অপশন",
    heading: "ছোট ছোট বিবরণেই তৈরি হয় পার্থক্য।",
    description:
      "আপনার ব্র্যান্ডের ভিজ্যুয়াল পরিচিতির সঙ্গে মানানসই সাইনেজ তৈরির জন্য দেখে নিন বিভিন্ন মেটাল ফিনিশ ও ডিজাইন অপশন।",
    materials: [
      {
        icon: Layers3,
        title: "ব্রাশড স্টেইনলেস স্টিল",
        description:
          "সূক্ষ্ম লিনিয়ার টেক্সচার মেটালিক লুকে তৈরি করে মার্জিত ও পরিমিত সৌন্দর্য।",
        tag: "টেক্সচার্ড ফিনিশ",
      },
      {
        icon: Sparkles,
        title: "মিরর ফিনিশ",
        description:
          "প্রতিফলিত সারফেস লেটারকে দেয় উজ্জ্বল, পালিশ করা আকর্ষণীয় মেটালিক লুক।",
        tag: "রিফ্লেক্টিভ ফিনিশ",
      },
      {
        icon: Palette,
        title: "কালারড PVD ফিনিশ",
        description:
          "রঙিন সারফেস ফিনিশ মেটাল লেটারে যোগ করতে পারে আলাদা ভিজ্যুয়াল বৈশিষ্ট্য।",
        tag: "কালার ফিনিশ",
      },
      {
        icon: ShieldCheck,
        title: "কাস্টম ফিনিশ",
        description:
          "প্রজেক্টের ডিজাইন ও প্রয়োজন অনুযায়ী নির্ধারণ করা যায় বিশেষ ফিনিশ।",
        tag: "কাস্টম অপশন",
      },
    ],
    noteTitle: "সঠিক ফিনিশ নির্বাচন করুন।",
    noteDescription:
      "প্রজেক্টের প্রয়োজন অনুযায়ী মেটালের গ্রেড, ফিনিশের প্রাপ্যতা এবং উপযোগিতা নিশ্চিত করা উচিত।",
    bottomLabel: "আপনার ব্র্যান্ডকে কেন্দ্র করে ডিজাইন",
  },
};

export default function StainlessSteelLettersMaterials() {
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
    <section className="bg-[var(--surface)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]"
          >
            {t.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
          >
            {t.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Material Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.materials.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl sm:p-7"
              >
                {/* Decorative Shape */}
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full border border-[var(--border)] transition-all duration-500 group-hover:scale-125 group-hover:border-[var(--brand)]/30" />

                <div className="relative z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="mt-7 inline-block text-[9px] font-semibold tracking-[0.15em] text-[var(--brand)] sm:text-[10px]">
                    {item.tag}
                  </span>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <span className="text-[10px] font-semibold tracking-widest text-[var(--muted)]">
                      UTTARA SIGN
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-[var(--brand)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
              {t.noteTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {t.noteDescription}
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold tracking-[0.15em] text-[var(--brand)]">
            <span className="h-px w-7 bg-[var(--brand)]" />
            {t.bottomLabel}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
