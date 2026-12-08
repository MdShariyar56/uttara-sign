
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  ShieldCheck,
  Palette,
  Lightbulb,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "MATERIALS & FINISHES",
    heading: "Built with the Right Materials.",
    description:
      "Material selection plays an important role in the appearance, structure, and durability of outdoor signage. Explore some commonly considered options.",
    materials: [
      {
        icon: Layers3,
        title: "ACP Panels",
        description:
          "A versatile panel option for creating clean exterior surfaces, structured signboards, and modern outdoor branding.",
        tag: "STRUCTURAL FINISH",
      },
      {
        icon: ShieldCheck,
        title: "Metal Structures",
        description:
          "Metal frameworks can provide structural support for freestanding signs and larger outdoor signage installations.",
        tag: "STRUCTURAL SUPPORT",
      },
      {
        icon: Lightbulb,
        title: "LED Lighting",
        description:
          "Illumination components can improve sign visibility and create a distinctive appearance in low-light conditions.",
        tag: "ILLUMINATION",
      },
      {
        icon: Palette,
        title: "Acrylic & Custom Finishes",
        description:
          "Acrylic elements, surface colors, and finishing details can help create a more distinctive branded appearance.",
        tag: "DESIGN DETAILS",
      },
    ],
    bottomTitle: "Every Material Has a Purpose.",
    bottomDescription:
      "The final material combination should be selected according to the design, location, structural requirements, and project budget.",
  },

  "বাংলা": {
    eyebrow: "ম্যাটেরিয়াল ও ফিনিশিং",
    heading: "সঠিক ম্যাটেরিয়ালে তৈরি হোক আপনার সাইনেজ।",
    description:
      "আউটডোর সাইনেজের সৌন্দর্য, কাঠামো ও স্থায়িত্বের ক্ষেত্রে ম্যাটেরিয়াল নির্বাচন গুরুত্বপূর্ণ ভূমিকা রাখে। পরিচিত কিছু ম্যাটেরিয়াল সম্পর্কে জেনে নিন।",
    materials: [
      {
        icon: Layers3,
        title: "ACP প্যানেল",
        description:
          "পরিচ্ছন্ন এক্সটেরিয়র সারফেস, সাইনবোর্ডের কাঠামো এবং আধুনিক আউটডোর ব্র্যান্ডিং তৈরিতে ব্যবহারযোগ্য একটি প্যানেল।",
        tag: "কাঠামোগত ফিনিশ",
      },
      {
        icon: ShieldCheck,
        title: "মেটাল স্ট্রাকচার",
        description:
          "স্বতন্ত্রভাবে স্থাপনযোগ্য সাইন এবং বড় আউটডোর সাইনেজের কাঠামোগত সাপোর্ট দিতে মেটাল ফ্রেমওয়ার্ক ব্যবহার করা যেতে পারে।",
        tag: "কাঠামোগত সাপোর্ট",
      },
      {
        icon: Lightbulb,
        title: "LED লাইটিং",
        description:
          "আলোর ব্যবস্থা সাইনের দৃশ্যমানতা বাড়াতে এবং কম আলোতেও আকর্ষণীয় পরিচিতি তৈরি করতে সাহায্য করে।",
        tag: "আলোকসজ্জা",
      },
      {
        icon: Palette,
        title: "অ্যাক্রিলিক ও কাস্টম ফিনিশ",
        description:
          "অ্যাক্রিলিক এলিমেন্ট, সারফেসের রং এবং বিভিন্ন ফিনিশিংয়ের মাধ্যমে সাইনেজে স্বতন্ত্র ব্র্যান্ড পরিচিতি তৈরি করা যায়।",
        tag: "ডিজাইনের বিস্তারিত",
      },
    ],
    bottomTitle: "প্রতিটি ম্যাটেরিয়ালের রয়েছে আলাদা ব্যবহার।",
    bottomDescription:
      "চূড়ান্ত ম্যাটেরিয়াল নির্বাচন করা উচিত ডিজাইন, স্থাপনের স্থান, কাঠামোগত প্রয়োজনীয়তা এবং প্রজেক্টের বাজেট অনুযায়ী।",
  },
};

export default function PylonOutdoorSignsMaterials() {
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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--brand)]" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-8 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Material Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.materials.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-lg sm:p-7"
              >
                {/* Decorative Element */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full border border-[var(--border)] transition-all duration-500 group-hover:scale-150 group-hover:border-[var(--brand)]/20" />

                <div className="relative">
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="text-[9px] font-bold tracking-[0.16em] text-[var(--brand)] sm:text-[10px]">
                    {item.tag}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-[var(--foreground)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-[var(--muted)] sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-7 h-[2px] w-9 rounded-full bg-[var(--brand)] transition-all duration-300 group-hover:w-16" />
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
          className="mt-10 flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h3 className="text-base font-bold text-[var(--foreground)] sm:text-lg">
              {t.bottomTitle}
            </h3>

            <p className="mt-2 text-xs leading-7 text-[var(--muted)] sm:text-sm">
              {t.bottomDescription}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
