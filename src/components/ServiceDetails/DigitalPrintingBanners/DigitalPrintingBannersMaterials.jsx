
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  ShieldCheck,
  Palette,
  Sticker,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "PRINT MATERIALS",
    heading: "The Right Material Makes a Difference.",
    description:
      "Every print project has different requirements. Explore some commonly used materials and choose an option based on your display environment and design goals.",
    materials: [
      {
        icon: Layers3,
        title: "Flex & Banner Media",
        description:
          "Flexible print surfaces commonly used for promotional banners, event graphics, and large-format displays.",
        tag: "BANNER PRINTING",
      },
      {
        icon: ShieldCheck,
        title: "Self-Adhesive Vinyl",
        description:
          "Adhesive-backed print media suitable for window graphics, branding, labels, and smooth surfaces.",
        tag: "VINYL GRAPHICS",
      },
      {
        icon: Palette,
        title: "Photo & Poster Paper",
        description:
          "Print media for posters, promotional visuals, presentations, and detailed graphic displays.",
        tag: "POSTER PRINTING",
      },
      {
        icon: Sticker,
        title: "Sticker Materials",
        description:
          "Printable sticker surfaces for product labels, branding elements, and decorative applications.",
        tag: "CUSTOM STICKERS",
      },
    ],
    noteTitle: "Not sure which material to choose?",
    noteDescription:
      "The right option depends on where the print will be used, its size, and the intended visual result.",
    button: "Request a Quote",
  },

  "বাংলা": {
    eyebrow: "প্রিন্টিং ম্যাটেরিয়াল",
    heading: "সঠিক ম্যাটেরিয়ালই তৈরি করে পার্থক্য।",
    description:
      "প্রতিটি প্রিন্টিং প্রজেক্টের প্রয়োজন আলাদা। বহুল ব্যবহৃত কিছু ম্যাটেরিয়াল সম্পর্কে জানুন এবং আপনার ডিসপ্লে ও ডিজাইনের উদ্দেশ্য অনুযায়ী উপযুক্তটি বেছে নিন।",
    materials: [
      {
        icon: Layers3,
        title: "ফ্লেক্স ও ব্যানার মিডিয়া",
        description:
          "প্রমোশনাল ব্যানার, ইভেন্ট গ্রাফিক্স এবং বড় আকারের ডিসপ্লের জন্য ব্যবহৃত নমনীয় প্রিন্টিং সারফেস।",
        tag: "ব্যানার প্রিন্টিং",
      },
      {
        icon: ShieldCheck,
        title: "সেলফ-অ্যাডহেসিভ ভিনাইল",
        description:
          "জানালার গ্রাফিক্স, ব্র্যান্ডিং, লেবেল এবং মসৃণ পৃষ্ঠে ব্যবহারের উপযোগী আঠাযুক্ত প্রিন্ট মিডিয়া।",
        tag: "ভিনাইল গ্রাফিক্স",
      },
      {
        icon: Palette,
        title: "ফটো ও পোস্টার পেপার",
        description:
          "পোস্টার, প্রচারণামূলক ভিজ্যুয়াল, প্রেজেন্টেশন এবং বিস্তারিত গ্রাফিক্সের জন্য প্রিন্ট মিডিয়া।",
        tag: "পোস্টার প্রিন্টিং",
      },
      {
        icon: Sticker,
        title: "স্টিকার ম্যাটেরিয়াল",
        description:
          "পণ্যের লেবেল, ব্র্যান্ডিং এবং ডেকোরেশনের জন্য ব্যবহারযোগ্য প্রিন্টিং স্টিকার সারফেস।",
        tag: "কাস্টম স্টিকার",
      },
    ],
    noteTitle: "কোন ম্যাটেরিয়ালটি বেছে নেবেন বুঝতে পারছেন না?",
    noteDescription:
      "সঠিক ম্যাটেরিয়াল নির্ভর করে প্রিন্টটি কোথায় ব্যবহার হবে, এর আকার এবং আপনার কাঙ্ক্ষিত ডিজাইনের ওপর।",
    button: "কোটেশন নিন",
  },
};

export default function DigitalPrintingBannersMaterials() {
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
    <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="grid gap-7 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--brand)]" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm leading-7 text-[var(--muted)] sm:text-[15px]"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Material Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {t.materials.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.09 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-lg sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                  />
                </div>

                <span className="mt-8 block text-[9px] font-bold tracking-[0.17em] text-[var(--brand)] sm:text-[10px]">
                  {item.tag}
                </span>

                <h3 className="mt-3 text-base font-bold text-[var(--foreground)] sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                  {item.description}
                </p>

                <div className="mt-7 h-[2px] w-9 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-10 flex flex-col gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="max-w-2xl">
            <h3 className="text-base font-bold text-[var(--foreground)] sm:text-lg">
              {t.noteTitle}
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
              {t.noteDescription}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:text-sm"
          >
            {t.button}
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
