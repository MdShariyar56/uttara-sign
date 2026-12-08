
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Palette,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "MATERIALS & FINISHES",
    heading: "Explore ACP Materials & Finishes.",
    description:
      "The right material and finish can shape the overall appearance of your branding project. Explore some commonly used ACP options.",
    items: [
      {
        icon: Layers3,
        title: "Standard ACP Panels",
        description:
          "Versatile aluminium composite panels for selected commercial cladding and branding applications.",
        tag: "PANEL OPTIONS",
      },
      {
        icon: Palette,
        title: "Solid Color Finishes",
        description:
          "Create a coordinated visual appearance with a range of solid color panel finishes.",
        tag: "COLOR OPTIONS",
      },
      {
        icon: Sparkles,
        title: "Metallic Finishes",
        description:
          "Explore metallic-inspired surfaces for a distinctive and contemporary architectural look.",
        tag: "PREMIUM LOOK",
      },
      {
        icon: ShieldCheck,
        title: "Custom Finishes",
        description:
          "Choose a finish based on the design direction, environment and requirements of your project.",
        tag: "CUSTOM DESIGN",
      },
    ],
    bottomTitle: "The Right Finish Makes a Difference.",
    bottomDescription:
      "Material and finish selection should consider the design, installation environment and project requirements.",
  },

  "বাংলা": {
    eyebrow: "উপকরণ ও ফিনিশিং",
    heading: "জেনে নিন ACP উপকরণ ও ফিনিশিং।",
    description:
      "সঠিক উপকরণ ও ফিনিশিং আপনার ব্র্যান্ডিং প্রজেক্টের সামগ্রিক লুক নির্ধারণে গুরুত্বপূর্ণ ভূমিকা রাখে। পরিচিত কিছু ACP অপশন দেখে নিন।",
    items: [
      {
        icon: Layers3,
        title: "স্ট্যান্ডার্ড ACP প্যানেল",
        description:
          "নির্বাচিত কমার্শিয়াল ক্ল্যাডিং ও ব্র্যান্ডিংয়ের কাজে ব্যবহারযোগ্য বহুমুখী অ্যালুমিনিয়াম কম্পোজিট প্যানেল।",
        tag: "প্যানেল অপশন",
      },
      {
        icon: Palette,
        title: "সলিড কালার ফিনিশ",
        description:
          "বিভিন্ন সলিড কালার প্যানেল ফিনিশের মাধ্যমে তৈরি করুন সমন্বিত ও আকর্ষণীয় ভিজ্যুয়াল লুক।",
        tag: "কালার অপশন",
      },
      {
        icon: Sparkles,
        title: "মেটালিক ফিনিশ",
        description:
          "আধুনিক আর্কিটেকচারাল লুকের জন্য বেছে নিতে পারেন মেটালিক ধাঁচের বিভিন্ন সারফেস।",
        tag: "প্রিমিয়াম লুক",
      },
      {
        icon: ShieldCheck,
        title: "কাস্টম ফিনিশ",
        description:
          "প্রজেক্টের ডিজাইন, পরিবেশ ও প্রয়োজন অনুযায়ী উপযুক্ত ফিনিশিং নির্বাচন করুন।",
        tag: "কাস্টম ডিজাইন",
      },
    ],
    bottomTitle: "সঠিক ফিনিশিং তৈরি করে আলাদা পরিচিতি।",
    bottomDescription:
      "উপকরণ ও ফিনিশিং নির্বাচনের সময় ডিজাইন, ইনস্টলেশনের পরিবেশ এবং প্রজেক্টের প্রয়োজন বিবেচনা করা উচিত।",
  },
};

export default function ACPBrandingMaterials() {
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
    <section className="overflow-hidden bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2">
            <Layers3 size={16} className="text-[var(--brand)]" />

            <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Material Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:border-[var(--brand)]/40 hover:shadow-xl sm:p-7"
              >
                {/* Decorative Background */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--brand)]/5 blur-2xl transition-all duration-500 group-hover:bg-[var(--brand)]/10" />

                <div className="relative z-10">
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-[var(--surface)] p-3 text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-[10px] font-semibold tracking-[0.12em] text-[var(--muted)]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[105px] text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <span className="text-xs font-medium text-[var(--muted)]">
                      0{index + 1}
                    </span>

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

        {/* Bottom Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                {t.bottomTitle}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {t.bottomDescription}
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
              <Sparkles size={22} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
