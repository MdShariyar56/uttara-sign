
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  ShieldCheck,
  Lightbulb,
  Palette,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "MATERIALS & FINISHES",
    heading: "The Right Materials Make Every Detail Matter.",
    description:
      "Choose from different materials and finishes to create office and reception signs that complement your interior and brand identity.",
    cards: [
      {
        title: "Acrylic Sheets",
        description:
          "A clean and polished material for reception logos, wall signs, and modern office displays.",
        label: "CLEAN & MODERN",
      },
      {
        title: "Stainless Steel",
        description:
          "A refined metallic finish that brings a premium and professional character to office branding.",
        label: "PREMIUM FINISH",
      },
      {
        title: "LED Lighting",
        description:
          "Lighting options that help selected reception and wall signs stand out in indoor environments.",
        label: "ILLUMINATED DESIGN",
      },
      {
        title: "ACP & Custom Finishes",
        description:
          "Versatile panel and finish options for creating coordinated office branding and wall displays.",
        label: "CUSTOM OPTIONS",
      },
    ],
    noteTitle: "Material Selection Matters",
    note:
      "The right material depends on your design, installation surface, indoor environment, and branding requirements.",
  },

  "বাংলা": {
    eyebrow: "ম্যাটেরিয়াল ও ফিনিশিং",
    heading: "সঠিক ম্যাটেরিয়ালেই ফুটে ওঠে প্রতিটি ডিজাইনের সৌন্দর্য।",
    description:
      "আপনার অফিসের ইন্টেরিয়র ও ব্র্যান্ড পরিচয়ের সাথে মানানসই সাইন তৈরি করতে বেছে নিন বিভিন্ন ধরনের ম্যাটেরিয়াল ও ফিনিশিং।",
    cards: [
      {
        title: "অ্যাক্রিলিক শিট",
        description:
          "রিসেপশন লোগো, দেয়ালের সাইন ও আধুনিক অফিস ডিসপ্লের জন্য পরিচ্ছন্ন ও আকর্ষণীয় ম্যাটেরিয়াল।",
        label: "আধুনিক ও পরিচ্ছন্ন",
      },
      {
        title: "স্টেইনলেস স্টিল",
        description:
          "অফিস ব্র্যান্ডিংয়ে প্রিমিয়াম ও পেশাদার লুক আনতে ব্যবহার করা যায় আকর্ষণীয় মেটালিক ফিনিশ।",
        label: "প্রিমিয়াম ফিনিশ",
      },
      {
        title: "LED লাইটিং",
        description:
          "ইনডোর পরিবেশে নির্দিষ্ট রিসেপশন ও ওয়াল সাইনকে আরও দৃশ্যমান করতে ব্যবহার করা যায় লাইটিং।",
        label: "আলোকিত ডিজাইন",
      },
      {
        title: "ACP ও কাস্টম ফিনিশ",
        description:
          "অফিস ব্র্যান্ডিং ও ওয়াল ডিসপ্লেতে সামঞ্জস্যপূর্ণ ডিজাইন তৈরির জন্য বিভিন্ন প্যানেল ও ফিনিশিং।",
        label: "কাস্টম অপশন",
      },
    ],
    noteTitle: "ম্যাটেরিয়াল নির্বাচন গুরুত্বপূর্ণ",
    note:
      "সঠিক ম্যাটেরিয়াল নির্ভর করে ডিজাইন, ইনস্টলেশনের পৃষ্ঠ, ইনডোর পরিবেশ এবং ব্র্যান্ডিংয়ের চাহিদার ওপর।",
  },
};

const icons = [
  Layers3,
  ShieldCheck,
  Lightbulb,
  Palette,
];

export default function OfficeReceptionSignsMaterials() {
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

        {/* Material Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.cards.map((item, index) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/5 sm:p-7"
              >
                {/* Decorative Shape */}
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[var(--brand)]/[0.04] transition-transform duration-500 group-hover:scale-150" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={25} />
                    </div>

                    <span className="text-[10px] font-bold tracking-[0.13em] text-[var(--muted)]">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-9">
                    <span className="text-[9px] font-bold tracking-[0.15em] text-[var(--brand)] sm:text-[10px]">
                      {item.label}
                    </span>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--foreground)] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <span className="text-[10px] font-semibold tracking-[0.13em] text-[var(--muted)]">
                      UTTARA SIGN
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
            <Sparkles size={22} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--foreground)] sm:text-base">
              {t.noteTitle}
            </h3>

            <p className="mt-1 text-sm leading-7 text-[var(--muted)]">
              {t.note}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
