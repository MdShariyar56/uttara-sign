
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Palette,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "MATERIALS & FINISHES",
    heading: "The Details Behind Every Sign",
    description:
      "The right material and finish play an important role in creating acrylic signage that complements your brand and space.",
    materials: [
      {
        title: "Clear Acrylic",
        description:
          "A transparent acrylic option for clean, minimal, and modern signage designs.",
        features: [
          "Transparent appearance",
          "Smooth surface",
          "Modern visual finish",
        ],
      },
      {
        title: "Colored Acrylic",
        description:
          "Colored acrylic sheets that help create signage aligned with your brand identity.",
        features: [
          "Different color options",
          "Custom design possibilities",
          "Consistent brand appearance",
        ],
      },
      {
        title: "Frosted Acrylic",
        description:
          "A soft, diffused appearance that works well for selected interior and privacy signage.",
        features: [
          "Frosted surface effect",
          "Subtle visual appearance",
          "Suitable for selected interiors",
        ],
      },
      {
        title: "Custom Finishes",
        description:
          "Different finishing approaches to achieve a signage style that suits your project.",
        features: [
          "Custom shapes and sizes",
          "Different surface finishes",
          "Project-based selection",
        ],
      },
    ],
    bottomHeading: "Designed Around Your Requirements",
    bottomDescription:
      "Material and finishing choices can be discussed according to your design, placement, and project requirements.",
    bottomLabel: "MATERIAL SELECTION",
  },

  বাংলা: {
    eyebrow: "ম্যাটেরিয়াল ও ফিনিশিং",
    heading: "প্রতিটি সাইনেজের পেছনের কারিগরি",
    description:
      "সঠিক ম্যাটেরিয়াল ও ফিনিশিং আপনার ব্র্যান্ড এবং জায়গার সঙ্গে মানানসই অ্যাক্রিলিক সাইনেজ তৈরি করতে গুরুত্বপূর্ণ ভূমিকা রাখে।",
    materials: [
      {
        title: "ক্লিয়ার অ্যাক্রিলিক",
        description:
          "পরিচ্ছন্ন, মিনিমাল এবং আধুনিক সাইনেজ ডিজাইনের জন্য স্বচ্ছ অ্যাক্রিলিক।",
        features: [
          "স্বচ্ছ ও পরিষ্কার লুক",
          "মসৃণ পৃষ্ঠ",
          "আধুনিক ভিজ্যুয়াল ফিনিশ",
        ],
      },
      {
        title: "কালারড অ্যাক্রিলিক",
        description:
          "আপনার ব্র্যান্ডের পরিচয়ের সঙ্গে মানানসই বিভিন্ন রঙের অ্যাক্রিলিক শিট।",
        features: [
          "বিভিন্ন রঙের সুবিধা",
          "কাস্টম ডিজাইনের সুযোগ",
          "ব্র্যান্ডের সঙ্গে সামঞ্জস্যপূর্ণ",
        ],
      },
      {
        title: "ফ্রস্টেড অ্যাক্রিলিক",
        description:
          "নরম ও diffused লুকের জন্য বিশেষ ধরনের অ্যাক্রিলিক ফিনিশ, যা নির্বাচিত ইন্টেরিয়র কাজে ব্যবহার করা যায়।",
        features: [
          "ফ্রস্টেড সারফেস",
          "মার্জিত ভিজ্যুয়াল লুক",
          "নির্বাচিত ইন্টেরিয়রের উপযোগী",
        ],
      },
      {
        title: "কাস্টম ফিনিশিং",
        description:
          "আপনার প্রজেক্টের প্রয়োজন অনুযায়ী বিভিন্ন ধরনের ফিনিশিং ও ডিজাইন তৈরি করার সুযোগ।",
        features: [
          "কাস্টম আকার ও ডিজাইন",
          "বিভিন্ন সারফেস ফিনিশ",
          "প্রজেক্ট অনুযায়ী নির্বাচন",
        ],
      },
    ],
    bottomHeading: "আপনার প্রয়োজন অনুযায়ী ডিজাইন",
    bottomDescription:
      "ডিজাইন, স্থাপনের জায়গা এবং প্রজেক্টের প্রয়োজন অনুযায়ী ম্যাটেরিয়াল ও ফিনিশিং নির্বাচন করা যায়।",
    bottomLabel: "ম্যাটেরিয়াল নির্বাচন",
  },
};

const materialIcons = [Layers3, Palette, ShieldCheck, Sparkles];

export default function AcrylicSignageMaterials() {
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
    <section className="bg-[var(--background)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Material Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.materials.map((item, index) => {
            const Icon = materialIcons[index];

            return (
              <motion.article
                key={`${lang}-${index}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/5 sm:p-7"
              >
                {/* Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                  />
                </div>

                {/* Text */}
                <h3 className="mt-7 text-base font-bold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-3 min-h-[84px] text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>

                {/* Features */}
                <div className="mt-5 space-y-3 border-t border-[var(--border)] pt-5">
                  {item.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-[var(--brand)]"
                      />

                      <span className="text-xs leading-6 text-[var(--muted)]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Information */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div className="max-w-2xl">
              <span className="text-[10px] font-semibold tracking-[0.17em] text-[var(--brand)]">
                {t.bottomLabel}
              </span>

              <h3 className="mt-3 text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                {t.bottomHeading}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {t.bottomDescription}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)]/10 text-[var(--brand)]">
              <Sparkles size={30} strokeWidth={1.5} />
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
