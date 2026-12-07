
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PanelsTopLeft,
  Layers3,
  Lightbulb,
  Palette,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "MATERIALS & FINISHING",
    heading: "Built With the",
    highlight: "Right Materials.",
    description:
      "The materials and finishing options play an important role in the appearance, durability and overall performance of LED signage.",
    materials: [
      {
        icon: PanelsTopLeft,
        number: "01",
        title: "Acrylic Panels",
        description:
          "Acrylic panels can provide a smooth surface for illuminated signage and help create clean, modern visual designs.",
        features: [
          "Smooth and clean appearance",
          "Different color possibilities",
          "Suitable for illuminated panels",
        ],
      },
      {
        icon: Layers3,
        number: "02",
        title: "Aluminum Frames",
        description:
          "Aluminum structures can be used to support signage and create a neat framework for different installations.",
        features: [
          "Structured frame support",
          "Lightweight material option",
          "Suitable for selected sign structures",
        ],
      },
      {
        icon: Lightbulb,
        number: "03",
        title: "LED Modules",
        description:
          "LED modules provide illumination for suitable sign designs, helping create clear and noticeable visual displays.",
        features: [
          "Illumination for sign panels",
          "Different lighting arrangements",
          "Selection based on design requirements",
        ],
      },
      {
        icon: Palette,
        number: "04",
        title: "Custom Finishes",
        description:
          "Different surface finishes, colors and design details can help align signage with your brand identity.",
        features: [
          "Brand-focused color selection",
          "Different surface appearances",
          "Custom design coordination",
        ],
      },
    ],
    bottomTitle: "Every Detail Matters",
    bottomDescription:
      "The final material combination depends on the signage design, installation environment, lighting requirements and project budget.",
    bottomLabel: "QUALITY STARTS WITH MATERIAL SELECTION",
  },

  বাংলা: {
    eyebrow: "উপকরণ ও ফিনিশিং",
    heading: "সঠিক উপকরণে তৈরি",
    highlight: "আকর্ষণীয় সাইনেজ।",
    description:
      "LED Signage-এর সৌন্দর্য, স্থায়িত্ব এবং সামগ্রিক কার্যকারিতায় উপকরণ ও ফিনিশিং গুরুত্বপূর্ণ ভূমিকা রাখে।",
    materials: [
      {
        icon: PanelsTopLeft,
        number: "০১",
        title: "অ্যাক্রিলিক প্যানেল",
        description:
          "আলোকিত সাইনেজের জন্য অ্যাক্রিলিক প্যানেল মসৃণ পৃষ্ঠ তৈরি করতে এবং আধুনিক ডিজাইন ফুটিয়ে তুলতে সাহায্য করে।",
        features: [
          "মসৃণ ও পরিচ্ছন্ন উপস্থাপনা",
          "বিভিন্ন রঙের সুযোগ",
          "আলোকিত প্যানেলের জন্য উপযোগী",
        ],
      },
      {
        icon: Layers3,
        number: "০২",
        title: "অ্যালুমিনিয়াম ফ্রেম",
        description:
          "সাইনেজকে সাপোর্ট দিতে এবং বিভিন্ন ইনস্টলেশনের জন্য সুন্দর কাঠামো তৈরি করতে অ্যালুমিনিয়াম ব্যবহার করা যায়।",
        features: [
          "কাঠামোগত সাপোর্ট",
          "হালকা ওজনের উপকরণ",
          "নির্বাচিত সাইন কাঠামোর জন্য উপযোগী",
        ],
      },
      {
        icon: Lightbulb,
        number: "০৩",
        title: "এলইডি মডিউল",
        description:
          "উপযুক্ত সাইন ডিজাইনে আলো তৈরি করতে LED Module ব্যবহার করা হয়, যা সাইনেজকে আরও দৃশ্যমান করে।",
        features: [
          "সাইন প্যানেলের আলোকসজ্জা",
          "বিভিন্ন আলোর বিন্যাস",
          "ডিজাইনের প্রয়োজন অনুযায়ী নির্বাচন",
        ],
      },
      {
        icon: Palette,
        number: "০৪",
        title: "কাস্টম ফিনিশিং",
        description:
          "বিভিন্ন সারফেস ফিনিশ, রঙ এবং ডিজাইনের মাধ্যমে সাইনেজকে আপনার ব্র্যান্ড পরিচয়ের সঙ্গে মানানসই করা যায়।",
        features: [
          "ব্র্যান্ড অনুযায়ী রঙ নির্বাচন",
          "বিভিন্ন ধরনের সারফেস",
          "নিজস্ব ডিজাইনের সমন্বয়",
        ],
      },
    ],
    bottomTitle: "প্রতিটি বিষয়ই গুরুত্বপূর্ণ",
    bottomDescription:
      "চূড়ান্ত উপকরণ নির্বাচন নির্ভর করে সাইনেজের ডিজাইন, স্থাপনের পরিবেশ, আলোর প্রয়োজন এবং প্রজেক্টের বাজেটের ওপর।",
    bottomLabel: "উপকরণ নির্বাচনের মাধ্যমেই মানের শুরু",
  },
};

export default function LEDSignageMaterials() {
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
          className="mx-auto mb-14 max-w-3xl text-center lg:mb-16"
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

        {/* Material Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.materials.map((material, index) => {
            const Icon = material.icon;

            return (
              <motion.div
                key={`${lang}-${material.number}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/[0.04] sm:p-7"
              >
                {/* Top */}
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--background)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-[var(--muted)]">
                    {lang === "বাংলা"
                      ? ["০১", "০২", "০৩", "০৪"][index]
                      : ["01", "02", "03", "04"][index]}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mt-8 text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                  {material.title}
                </h3>

                <p className="mt-4 min-h-[105px] text-sm leading-7 text-[var(--muted)]">
                  {material.description}
                </p>

                {/* Features */}
                <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-6">
                  {material.features.map((feature) => (
                    <div
                      key={feature}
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
                <div className="mt-7 flex items-center justify-between">
                  <span className="h-[2px] w-10 bg-[var(--brand)] transition-all duration-500 group-hover:w-20" />

                  <ArrowUpRight
                    size={19}
                    className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                  />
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
            <Sparkles size={23} />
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
