
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Palette,
  Lightbulb,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "MATERIALS & FINISHES",
    heading: "The Right Materials Make a Difference.",
    description:
      "Explore material and finishing options that can help create a storefront aligned with your brand identity and design requirements.",
    materials: [
      {
        icon: Layers3,
        title: "ACP Panels",
        description:
          "Aluminium Composite Panels offer a clean surface for modern storefront designs and coordinated branding.",
        tags: ["Modern Surface", "Color Options", "Panel Finishes"],
      },
      {
        icon: ShieldCheck,
        title: "Stainless Steel",
        description:
          "Metal lettering and decorative details can add a refined and professional appearance to storefront signage.",
        tags: ["Premium Appearance", "Metal Finish", "Dimensional Details"],
      },
      {
        icon: Lightbulb,
        title: "LED Components",
        description:
          "Suitable LED lighting elements can be incorporated into signage designs for illuminated brand presentation.",
        tags: ["Illuminated Options", "LED Modules", "Light Effects"],
      },
      {
        icon: Palette,
        title: "Acrylic & Custom Finishes",
        description:
          "Acrylic elements and selected finishes provide additional flexibility for creating distinctive storefront designs.",
        tags: ["Acrylic Options", "Custom Colors", "Creative Finishes"],
      },
    ],
    noteTitle: "Designed Around Your Requirements",
    note:
      "Material selection depends on the design, installation environment, project requirements and actual material availability.",
  },

  বাংলা: {
    eyebrow: "উপকরণ ও ফিনিশিং",
    heading: "সঠিক উপকরণ ডিজাইনে আনে পার্থক্য।",
    description:
      "আপনার ব্র্যান্ড পরিচয় এবং ডিজাইনের প্রয়োজন অনুযায়ী স্টোরফ্রন্ট তৈরির জন্য বিভিন্ন উপকরণ ও ফিনিশিং সম্পর্কে জানুন।",
    materials: [
      {
        icon: Layers3,
        title: "ACP প্যানেল",
        description:
          "Aluminium Composite Panel আধুনিক স্টোরফ্রন্ট এবং সমন্বিত ব্র্যান্ডিং ডিজাইনের জন্য সুন্দর সারফেস তৈরি করে।",
        tags: ["আধুনিক সারফেস", "বিভিন্ন রং", "প্যানেল ফিনিশ"],
      },
      {
        icon: ShieldCheck,
        title: "স্টেইনলেস স্টিল",
        description:
          "মেটাল লেটারিং এবং ডেকোরেটিভ ডিটেইল স্টোরফ্রন্ট সাইনেজে দিতে পারে মার্জিত ও পেশাদার উপস্থাপনা।",
        tags: ["প্রিমিয়াম লুক", "মেটাল ফিনিশ", "থ্রিডি ডিটেইল"],
      },
      {
        icon: Lightbulb,
        title: "LED উপাদান",
        description:
          "আলোকিত ব্র্যান্ড উপস্থাপনার জন্য সাইনেজ ডিজাইনে উপযুক্ত LED Lighting Element ব্যবহার করা যায়।",
        tags: ["আলোকিত ডিজাইন", "LED মডিউল", "লাইট ইফেক্ট"],
      },
      {
        icon: Palette,
        title: "অ্যাক্রিলিক ও কাস্টম ফিনিশ",
        description:
          "অ্যাক্রিলিক উপাদান এবং বিভিন্ন ফিনিশ স্টোরফ্রন্ট ডিজাইনে আরও সৃজনশীলতার সুযোগ তৈরি করে।",
        tags: ["অ্যাক্রিলিক অপশন", "কাস্টম রং", "ক্রিয়েটিভ ফিনিশ"],
      },
    ],
    noteTitle: "আপনার প্রয়োজন অনুযায়ী ডিজাইন",
    note:
      "উপকরণ নির্বাচন নির্ভর করে ডিজাইন, ইনস্টলেশনের পরিবেশ, প্রজেক্টের প্রয়োজন এবং উপকরণের প্রাপ্যতার ওপর।",
  },
};

export default function ShopfrontSignageMaterials() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const saved = localStorage.getItem("uttara-language");
      setLanguage(saved === "বাংলা" ? "বাংলা" : "EN");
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
    <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 flex items-center justify-center gap-2"
          >
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
          >
            {t.heading}
          </motion.h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </div>

        {/* Material Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.materials.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 sm:p-7"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[var(--brand)]/[0.04] transition-transform duration-500 group-hover:scale-150" />

                <div className="relative z-10">
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)]">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[105px] text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="my-6 h-px w-full bg-[var(--border)]" />

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-[10px] font-medium text-[var(--muted)] sm:text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--muted)]">
                      MATERIAL OPTION
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-[var(--brand)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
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
          className="mt-10 flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
            <Sparkles size={21} />
          </div>

          <div>
            <h3 className="text-base font-semibold text-[var(--foreground)] sm:text-lg">
              {t.noteTitle}
            </h3>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {t.note}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
