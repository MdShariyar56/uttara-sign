
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  ShieldCheck,
  PanelsTopLeft,
  Palette,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "MATERIAL & FINISH",
    heading: "The Right Materials Make a Difference.",
    description:
      "Material selection plays an important role in the appearance, durability and overall finish of channel letter signage.",
    items: [
      {
        number: "01",
        title: "Acrylic",
        subtitle: "SMOOTH & VERSATILE",
        description:
          "Acrylic is commonly used for channel letter faces. It offers a smooth surface and can be selected in different colors and finishes.",
        features: [
          "Smooth surface finish",
          "Different color options",
          "Suitable for illuminated faces",
        ],
        icon: PanelsTopLeft,
      },
      {
        number: "02",
        title: "Stainless Steel",
        subtitle: "PREMIUM METALLIC LOOK",
        description:
          "Stainless steel can create a clean metallic appearance and is often considered for premium and modern signage designs.",
        features: [
          "Modern metallic appearance",
          "Professional finish",
          "Different finishing options",
        ],
        icon: ShieldCheck,
      },
      {
        number: "03",
        title: "Aluminum",
        subtitle: "LIGHTWEIGHT & FLEXIBLE",
        description:
          "Aluminum is a versatile material used in fabricated lettering, offering flexibility for different signage shapes and designs.",
        features: [
          "Lightweight construction",
          "Versatile fabrication",
          "Suitable for different designs",
        ],
        icon: Layers3,
      },
      {
        number: "04",
        title: "Custom Finishes",
        subtitle: "DESIGNED AROUND YOUR BRAND",
        description:
          "Custom colors and surface finishes can help create a signage style that complements your brand identity and design concept.",
        features: [
          "Custom color selection",
          "Different surface finishes",
          "Brand-focused appearance",
        ],
        icon: Palette,
      },
    ],
    bottomTitle: "Choosing the Right Material",
    bottomNote:
      "The final material depends on the signage design, installation location, lighting requirements and project budget. Available options should be confirmed before production.",
  },

  বাংলা: {
    eyebrow: "উপকরণ ও ফিনিশিং",
    heading: "সঠিক উপকরণই তৈরি করে সুন্দর সাইনেজ।",
    description:
      "চ্যানেল লেটার সাইনেজের সৌন্দর্য, স্থায়িত্ব এবং সামগ্রিক ফিনিশিংয়ের ক্ষেত্রে উপকরণ নির্বাচন গুরুত্বপূর্ণ ভূমিকা রাখে।",
    items: [
      {
        number: "০১",
        title: "অ্যাক্রিলিক",
        subtitle: "মসৃণ ও বহুমুখী",
        description:
          "চ্যানেল লেটারের সামনের অংশ তৈরিতে অ্যাক্রিলিক সাধারণত ব্যবহৃত হয়। এতে মসৃণ পৃষ্ঠ এবং বিভিন্ন রঙ ও ফিনিশিংয়ের সুযোগ রয়েছে।",
        features: [
          "মসৃণ পৃষ্ঠের ফিনিশিং",
          "বিভিন্ন রঙের বিকল্প",
          "আলোকিত অক্ষরের সামনের অংশে উপযোগী",
        ],
        icon: PanelsTopLeft,
      },
      {
        number: "০২",
        title: "স্টেইনলেস স্টিল",
        subtitle: "প্রিমিয়াম মেটালিক লুক",
        description:
          "স্টেইনলেস স্টিল সাইনেজে আধুনিক মেটালিক লুক তৈরি করতে পারে। প্রিমিয়াম ও আধুনিক ডিজাইনে এটি বিবেচনা করা হয়।",
        features: [
          "আধুনিক মেটালিক লুক",
          "পেশাদার ফিনিশিং",
          "বিভিন্ন ধরনের ফিনিশিং",
        ],
        icon: ShieldCheck,
      },
      {
        number: "০৩",
        title: "অ্যালুমিনিয়াম",
        subtitle: "হালকা ও বহুমুখী",
        description:
          "অ্যালুমিনিয়াম দিয়ে বিভিন্ন আকৃতি ও ডিজাইনের অক্ষর তৈরি করা যায়। এটি একটি বহুমুখী নির্মাণ উপকরণ।",
        features: [
          "তুলনামূলক হালকা গঠন",
          "বিভিন্নভাবে তৈরি করা যায়",
          "বিভিন্ন ডিজাইনের জন্য উপযোগী",
        ],
        icon: Layers3,
      },
      {
        number: "০৪",
        title: "কাস্টম ফিনিশিং",
        subtitle: "আপনার ব্র্যান্ডের ডিজাইনে",
        description:
          "আপনার ব্র্যান্ডের পরিচিতি ও ডিজাইন কনসেপ্টের সঙ্গে মানানসই বিভিন্ন রঙ এবং সারফেস ফিনিশিং নির্বাচন করা যেতে পারে।",
        features: [
          "নিজস্ব রঙ নির্বাচন",
          "বিভিন্ন সারফেস ফিনিশিং",
          "ব্র্যান্ডের সঙ্গে সামঞ্জস্যপূর্ণ লুক",
        ],
        icon: Palette,
      },
    ],
    bottomTitle: "সঠিক উপকরণ নির্বাচন",
    bottomNote:
      "চূড়ান্ত উপকরণ নির্ভর করবে সাইনেজের ডিজাইন, স্থাপনের স্থান, আলোর প্রয়োজন এবং প্রজেক্টের বাজেটের ওপর। উৎপাদনের আগে উপকরণের প্রাপ্যতা নিশ্চিত করতে হবে।",
  },
};

export default function ChannelLetterMaterials() {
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
    <section className="relative overflow-hidden bg-[var(--background)] py-20 transition-colors duration-300 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* Heading */}
        <div className="mb-14 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-[2px] w-9 bg-[var(--brand)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              {t.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-extrabold leading-tight text-[var(--foreground)] md:text-5xl"
          >
            {t.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] md:text-base"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Material Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-300 md:p-7"
              >
                {/* Top */}
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <span className="text-sm font-bold text-[var(--muted)]">
                    {item.number}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--brand)]">
                    {item.subtitle}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-[var(--foreground)] transition-colors group-hover:text-[var(--brand)]">
                    {item.title}
                  </h3>

                  <p className="mt-4 min-h-[120px] text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="my-6 h-px bg-[var(--border)]" />

                {/* Features */}
                <div className="space-y-3">
                  {item.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[var(--muted)]"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[var(--brand)]"
                      />

                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className="mt-7 flex items-center justify-end border-t border-[var(--border)] pt-5">
                  <ArrowUpRight
                    size={19}
                    className="text-[var(--brand)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:flex-row md:items-center md:p-8"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
            <Layers3 size={23} />
          </div>

          <div>
            <h3 className="mb-2 font-bold text-[var(--foreground)]">
              {t.bottomTitle}
            </h3>

            <p className="text-sm leading-7 text-[var(--muted)] md:text-base">
              {t.bottomNote}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
